import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, Plus, GripVertical } from "lucide-react";
import { motion } from "framer-motion";

const questionTypes = {
  multiple_choice: "בחירה מרובה",
  text: "טקסט חופשי",
  rating: "דירוג (1-5)",
  yes_no: "כן/לא"
};

export default function QuestionEditor({ question, index, onUpdate, onRemove }) {
  const addOption = () => {
    onUpdate({
      options: [...(question.options || []), ""]
    });
  };

  const updateOption = (optionIndex, value) => {
    const newOptions = [...question.options];
    newOptions[optionIndex] = value;
    onUpdate({ options: newOptions });
  };

  const removeOption = (optionIndex) => {
    onUpdate({
      options: question.options.filter((_, i) => i !== optionIndex)
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="border border-gray-200 hover:border-purple-300 transition-colors duration-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-2">
              <GripVertical className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-sm font-medium">
                    שאלה {index + 1}
                  </span>
                  <Checkbox
                    checked={question.required}
                    onCheckedChange={(checked) => onUpdate({ required: checked })}
                  />
                  <label className="text-sm text-gray-600">שאלה חובה</label>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onRemove}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    נוסח השאלה
                  </label>
                  <Input
                    value={question.question}
                    onChange={(e) => onUpdate({ question: e.target.value })}
                    placeholder="הכניסו את השאלה..."
                    className="text-right"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    סוג השאלה
                  </label>
                  <Select
                    value={question.type}
                    onValueChange={(value) => onUpdate({ type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(questionTypes).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {(question.type === "multiple_choice" || question.type === "yes_no") && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    אפשרויות תשובה
                  </label>
                  <div className="space-y-2">
                    {question.type === "yes_no" ? (
                      <div className="flex gap-2">
                        <Input value="כן" disabled className="text-right" />
                        <Input value="לא" disabled className="text-right" />
                      </div>
                    ) : (
                      <>
                        {question.options?.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex gap-2">
                            <Input
                              value={option}
                              onChange={(e) => updateOption(optionIndex, e.target.value)}
                              placeholder={`אפשרות ${optionIndex + 1}`}
                              className="text-right"
                            />
                            {question.options.length > 2 && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeOption(optionIndex)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={addOption}
                          className="w-full rounded-xl"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          הוספת אפשרות
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}