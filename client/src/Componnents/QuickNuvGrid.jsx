import React from "react";
import QuickNav from "./QuickNav"; 

export default function QuickNavGrid({ actions }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">פעולות מהירות</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <QuickNav
            key={index}
            title1={action.title1}
            title2={action.title2}
            linkTo={action.linkTo}
          />
        ))}
      </div>
    </div>
  );
}
