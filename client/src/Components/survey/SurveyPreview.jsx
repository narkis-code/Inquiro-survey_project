import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function SurveyPreview({ survey, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="border-0 shadow-2xl bg-white">
        <CardHeader className="border-b border-gray-100 p-8">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="rounded-xl"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              חזרה לעריכה
            </Button>
            <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
              תצוגה מקדימה
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-right mb-2">
            {survey.title || "כותרת הסקר"}
          </CardTitle>
          <p className="text-gray-600 text-right">
            {survey.description || "תיאור הסקר יופיע כאן"}
          </p>
        </CardHeader>
        
        <CardContent className="p-8">
          <div className="space-y-8">
            {survey.questions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-start gap-3">
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-sm font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-right mb-3">
                      {question.question || "נוסח השאלה"}
                      {question.required && <span className="text-red-500 mr-1">*</span>}
                    </h3>
                    
                    {question.type === "multiple_choice" && (
                      <RadioGroup className="space-y-2">
                        {question.options?.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center space-x-2 space-x-reverse">
                            <RadioGroupItem value={option} id={`${question.id}-${optionIndex}`} />
                            <Label htmlFor={`${question.id}-${optionIndex}`} className="text-right">
                              {option || `אפשרות ${optionIndex + 1}`}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    )}
                    
                    {question.type === "yes_no" && (
                      <RadioGroup className="space-y-2">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <RadioGroupItem value="yes" id={`${question.id}-yes`} />
                          <Label htmlFor={`${question.id}-yes`}>כן</Label>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <RadioGroupItem value="no" id={`${question.id}-no`} />
                          <Label htmlFor={`${question.id}-no`}>לא</Label>
                        </div>
                      </RadioGroup>
                    )}
                    
                    {question.type === "text" && (
                      <Textarea 
                        placeholder="כתבו את תשובתכם כאן..."
                        className="text-right"
                        disabled
                      />
                    )}
                    
                    {question.type === "rating" && (
                      <div className="flex gap-2 justify-end">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="w-8 h-8 text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {survey.questions.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>אין שאלות להצגה עדיין</p>
              </div>
            )}
            
            <div className="pt-6 border-t border-gray-100">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 py-3 rounded-xl">
                שליחת התשובות
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}