import React, { useState } from "react";
import "../CSS/QuestionEditor.css";
import { fetchFromServer } from "../hooks/useFetch";

export default function QuestionEditor({ question, index, onUpdate, onRemove, onSave, onEdit,surveyId }) {
  const [newOptionValue, setNewOptionValue] = useState("");
  const [isAddingOption, setIsAddingOption] = useState(false);
  const [isSaved, setIsSaved] = useState(question.saved ?? false);
  const [editingOptions, setEditingOptions] = useState({}); // { idx: true/false }

  // בקרת עריכת השאלה
  const isEditing = question.isEditing ?? !question.saved;
  const canAddOption = question.saved && isEditing;

  // --- פונקציות עדכון ---

  const updateField = (field, value) => {
    onUpdate(question.key, field, value);
  };

  // עדכון אפשרות תשובה בשרת ובקומפוננטה
  const updateOptionValue = async (idx, value) => {
    const options = [...(question.options || [])];
    options[idx] = { ...options[idx], value };
    updateField("options", options);

    const option = options[idx];
    if (option.id) {
      try {
        await fetchFromServer(`answerOptions/${option.id}`, "PUT", {
          answer_option: value,
           survey_id:surveyId
        });
      } catch (err) {
        alert("שגיאה בעדכון אפשרות");
      }
    }
  };

  // שליטה בלחיצה על כפתור עריכת אפשרות
  const toggleEditOption = async (idx) => {
    const currentlyEditing = editingOptions[idx];

    if (!currentlyEditing) {
      // מתחילים עריכה
      setEditingOptions((prev) => ({ ...prev, [idx]: true }));
    } else {
      // שומרים את העריכה
      await updateOptionValue(idx, question.options[idx].value);
      setEditingOptions((prev) => ({ ...prev, [idx]: false }));
      alert("השינוי נשמר בהצלחה");
    }
  };

  // שינוי הערך של אפשרות תשובה (במהלך עריכה)
  const handleOptionChange = (idx, newValue) => {
    const options = [...(question.options || [])];
    options[idx] = { ...options[idx], value: newValue };
    updateField("options", options);
  };

  // הסרת אפשרות
  const removeOption = async (idx) => {
    const option = question.options[idx];
    if (option.id) {
      try {
        await fetchFromServer(`answerOptions/${option.id}`, "DELETE");
      } catch (err) {
        alert("שגיאה במחיקת אפשרות");
        return;
      }
    }
    const updatedOptions = question.options.filter((_, i) => i !== idx);
    updateField("options", updatedOptions);
  };

  // שמירת אפשרות חדשה
  const saveNewOption = async () => {
    if (!question.saved || !question.id) return;

    if (newOptionValue.trim() === "") {
      alert("הכנס ערך לאפשרות לפני ההוספה");
      return;
    }

    try {
      const result = await fetchFromServer("answerOptions", "POST", {
        question_id: question.id,
        answer_option: newOptionValue.trim(),
        survey_id:surveyId
      });

      const newOption = { id: result.insertId, value: newOptionValue.trim() };
      const updatedOptions = [...(question.options || []), newOption];
      updateField("options", updatedOptions);

      setNewOptionValue("");
      setIsAddingOption(false);
    } catch (err) {
      alert(`שגיאה בהוספת אפשרות: ${err}`);
    }
  };

  // שמירת השאלה
  const handleSaveClick = () => {
    if (!question.description.trim()) {
      alert("נא להכניס נוסח שאלה לפני השמירה");
      return;
    }

    onSave({ ...question, required: question.required });
    setIsSaved(true);
  };

  // הפעלת מצב עריכה לשאלה (הורה אחראי לעדכון ה-isEditing)
  const handleEditClick = () => {
    if (onEdit) {
      onEdit(question.key);
    }
  };


  // רינדור אפשרויות תשובה
  const renderOptions = () => {
    return (question.options || []).map((option, idx) => {
      const isOptionEditing = editingOptions[idx] === true;

      return (
        <div key={option.id || idx} className="option-row">
          <input
            type="text"
            value={option.value}
            onChange={(e) => handleOptionChange(idx, e.target.value)}
            placeholder={`אפשרות ${idx + 1}`}
            disabled={!isEditing || !isOptionEditing}
          />
          {isEditing && (
            <>
              <button
                className="option-update-btn"
                onClick={() => toggleEditOption(idx)}
                title={isOptionEditing ? "שמור אפשרות" : "ערוך אפשרות"}
              >
                ✎
              </button>
              
                <button
                  className="option-remove-btn"
                  onClick={() => removeOption(idx)}
                  title="הסר אפשרות"
                >
                  ×
                </button>
            </>
          )}
        </div>
      );
    });
  };

  // כפתור הוספת אפשרות חדשה
  const renderAddOptionButton = () => {
    if (!canAddOption) {
      return (
        <button
          className="add-option-btn disabled"
          disabled
          title="שמור את השאלה כדי להוסיף אפשרויות"
        >
          + הוספת אפשרות
        </button>
      );
    }

    if (isAddingOption) {
      return (
        <div className="option-row new-option-row">
          <input
            type="text"
            value={newOptionValue}
            onChange={(e) => setNewOptionValue(e.target.value)}
            placeholder="אפשרות חדשה"
          />
          <button className="save-option-btn" onClick={saveNewOption}>
            שמור אפשרות
          </button>
        </div>
      );
    }

    return (
      <button className="add-option-btn" onClick={() => setIsAddingOption(true)}>
        + הוספת אפשרות
      </button>
    );
  };

  return (
    <div className={`question-card`} dir="rtl">
      <div className="question-header">
        <span className="question-index">שאלה {index + 1}</span>

       {!isSaved && (<div className="checkbox-container">
          <input
            type="checkbox"
            checked={question.required || false}
            onChange={(e) => updateField("required", e.target.checked)}
            id={`required-checkbox-${question.id}`}
            disabled={!isEditing}
          />
          <label htmlFor={`required-checkbox-${question.id}`}>שאלה חובה</label>
        </div>
        )}
        <>
            <button className="edit-btn" onClick={handleEditClick} title="עדכן שאלה">
              ✎
            </button>
            <button className="remove-btn" onClick={() => onRemove(question.key)} title="הסר שאלה">
              ×
            </button>
        </>
        
        {/* // : (
        //   <button className="remove-btn" onClick={() => onRemove(question.key)} title="הסר שאלה">
        //     ×
        //   </button>
        // )
        } */}
      </div>
   <div className={`questionInto ${!isEditing ? "disabled" : ""}`}>
      <div>
        <label>נוסח השאלה</label>
        <input
          type="text"
          value={question.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="הכניסו את השאלה..."
          disabled={!isEditing}
        />
      </div>
      <div>
        <label>אפשרויות תשובה (בחירה אחת)</label>
        <div className="options-list">{renderOptions()}</div>
        {renderAddOptionButton()}
      </div>

      {!isSaved && (
        <button className="next-question-btn" onClick={handleSaveClick}>
          שמור שאלה
        </button>
      )}
    </div>
  </div>
  );
}