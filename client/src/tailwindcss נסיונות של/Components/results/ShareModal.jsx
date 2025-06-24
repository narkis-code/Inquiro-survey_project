import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Copy, Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function ShareModal({ isOpen, onClose, surveyId, surveyTitle }) {
  const shareUrl = `${window.location.origin}${createPageUrl(`TakeSurvey?id=${surveyId}`)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    // You could add a toast notification here to confirm copy
  };

  const shareOptions = [
    {
      name: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`השתתפו בסקר: ${surveyTitle}`)}`,
      color: "bg-sky-500 hover:bg-sky-600"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(surveyTitle)}`,
      color: "bg-blue-700 hover:bg-blue-800"
    },
    {
      name: "Email",
      icon: Mail,
      href: `mailto:?subject=${encodeURIComponent(`השתתפו בסקר: ${surveyTitle}`)}&body=${encodeURIComponent(`אני מזמין אותך להשתתף בסקר. לחץ על הקישור כדי להתחיל: ${shareUrl}`)}`,
      color: "bg-gray-500 hover:bg-gray-600"
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-right">שתף את הסקר</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-500 text-right">
            העתיקו את הקישור או שתפו ישירות ברשתות החברתיות.
          </p>
          <div className="flex space-x-2 space-x-reverse">
            <Input value={shareUrl} readOnly className="text-left" />
            <Button size="icon" onClick={copyToClipboard}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {shareOptions.map(option => (
              <a 
                key={option.name}
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 p-3 text-white rounded-lg transition-colors ${option.color}`}
              >
                <option.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{option.name}</span>
              </a>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}