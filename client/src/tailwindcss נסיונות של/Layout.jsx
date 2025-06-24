// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// // import { createPageUrl } from "@/utils";
// import { BarChart3, Plus, Home, ClipboardList, Menu, X, ChevronLeft, ChevronRight, LogOut } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { User } from "@/entities/User";


// // const navigationItems = [
// //   {
// //     title: "דף הבקרה",
// //     url: createPageUrl("Dashboard"),
// //     icon: BarChart3,
// //   },
// //   {
// //     title: "יצירת סקר",
// //     url: createPageUrl("CreateSurvey"),
// //     icon: Plus,
// //   },
// //   {
// //     title: "הסקרים שלי",
// //     url: createPageUrl("MySurveys"),
// //     icon: ClipboardList,
// //   },
// // ];

// export default function Layout({ children, currentPageName }) {
//   const location = useLocation();
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const checkAuthAndRedirect = async () => {
//       const publicPages = ['HomePage', 'AuthDemo', 'PublicSurveys', 'TakeSurvey'];
//       const isPublicPage = publicPages.includes(currentPageName);

//       try {
//         const currentUser = await User.me();
//         setUser(currentUser);
//         // User is logged in. If they are on a public page, redirect to Dashboard.
//         if (isPublicPage) {
//           //window.location.replace(createPageUrl('Dashboard'));
//         }
//       } catch (error) {
//         // User is not logged in.
//         setUser(null);
//         // If they are on a protected page, redirect to HomePage.
//         if (!isPublicPage) {
//           //window.location.replace(createPageUrl('HomePage'));
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     checkAuthAndRedirect();
//   }, [currentPageName]);

//   const handleLogout = async () => {
//     try {
//       await User.logout();
//       setUser(null);
//       window.location.reload();
//     } catch (error) {
//       console.error("Logout error:", error);
//       alert("שגיאה בהתנתקות. אנא נסו שוב.");
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
//           <p className="text-gray-600">טוען...</p>
//         </div>
//       </div>
//     );
//   }

//   // If user is not logged in, render only the public page content without any layout
//   if (!user) {
//     return <>{children}</>;
//   }

//   // If user is logged in, render the full layout with sidebar and content
//   return (
//     <div className="min-h-screen flex w-full rtl">
//       <style>{`
//       @import "tailwindcss";
//       @tailwind base;
//       @tailwind components;
//       @tailwind utilities;

//         :root {
//           --primary-deep: #1e293b;
//           --primary-purple: #8b5cf6;
//           --primary-green: #10b981;
//           --accent-blue: #3b82f6;
//           --surface: #ffffff;
//           --surface-soft: #f8fafc;
//           --text-primary: #0f172a;
//           --text-secondary: #64748b;
//           --border-soft: #e2e8f0;
//         }
        
//         body {
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
//           background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
//           min-height: 100vh;
//         }
        
//         .gradient-bg {
//           background: linear-gradient(135deg, var(--primary-deep) 0%, var(--primary-purple) 100%);
//         }
        
//         .card-hover {
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }
        
//         .card-hover:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//         }
        
//         .animate-fade-in {
//           animation: fadeIn 0.6s ease-out;
//         }
        
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         .rtl {
//           direction: rtl;
//         }
//       `}</style>

//       {/* Desktop Sidebar */}
//       <aside className={`hidden md:flex flex-col bg-white border-l border-gray-200 transition-all duration-300 ${
//         isCollapsed ? 'w-16' : 'w-64'
//       }`}>
//         {/* Header */}
//         <div className="border-b border-gray-200 p-4 flex items-center gap-3">
//           <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
//             <BarChart3 className="w-6 h-6 text-white" />
//           </div>
//           {!isCollapsed && (
//             <div className="overflow-hidden">
//               <h2 className="font-bold text-xl text-gray-900">SurveyMaster</h2>
//               <p className="text-sm text-gray-500">שלום, {user.full_name}</p>
//             </div>
//           )}
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 p-4">
//           <div className="space-y-2">
//             {navigationItems.map((item) => (
//               <Link
//                 key={item.title}
//                 to={item.url}
//                 className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 ${
//                   location.pathname === item.url ? 'bg-purple-50 text-purple-700' : 'text-gray-600'
//                 } ${isCollapsed ? 'justify-center' : ''}`}
//               >
//                 <item.icon className="w-5 h-5 flex-shrink-0" />
//                 {!isCollapsed && <span className="font-medium">{item.title}</span>}
//               </Link>
//             ))}
//           </div>
//         </nav>

//         {/* User Info & Logout */}
//         <div className="border-t border-gray-200 p-4 space-y-2">
//           {!isCollapsed && (
//             <Button
//               variant="ghost"
//               onClick={handleLogout}
//               className="w-full flex items-center gap-3 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-xl px-3 py-3"
//             >
//               <LogOut className="w-5 h-5" />
//               <span className="font-medium">התנתק</span>
//             </Button>
//           )}
          
//           <Button
//             variant="ghost"
//             onClick={() => setIsCollapsed(!isCollapsed)}
//             className={`w-full flex items-center gap-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-xl px-3 py-3 ${
//               isCollapsed ? 'justify-center' : ''
//             }`}
//           >
//             {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
//             {!isCollapsed && <span className="font-medium">כווץ תפריט</span>}
//           </Button>
//         </div>
//       </aside>

//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
//           <aside className="w-64 h-full bg-white" onClick={(e) => e.stopPropagation()}>
//             {/* Mobile Header */}
//             <div className="border-b border-gray-200 p-4 flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
//                   <BarChart3 className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <h2 className="font-bold text-lg text-gray-900">SurveyMaster</h2>
//                   <p className="text-xs text-gray-500">{user.full_name}</p>
//                 </div>
//               </div>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={() => setIsMobileMenuOpen(false)}
//               >
//                 <X className="w-5 h-5" />
//               </Button>
//             </div>

//             {/* Mobile Navigation */}
//             <nav className="p-4 flex-1">
//               <div className="space-y-2">
//                 {navigationItems.map((item) => (
//                   <Link
//                     key={item.title}
//                     to={item.url}
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 ${
//                       location.pathname === item.url ? 'bg-purple-50 text-purple-700' : 'text-gray-600'
//                     }`}
//                   >
//                     <item.icon className="w-5 h-5" />
//                     <span className="font-medium">{item.title}</span>
//                   </Link>
//                 ))}
//               </div>
//             </nav>

//             {/* Mobile Logout */}
//             <div className="border-t border-gray-200 p-4">
//               <Button
//                 variant="ghost"
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-3 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-xl px-3 py-3"
//               >
//                 <LogOut className="w-5 h-5" />
//                 <span className="font-medium">התנתק</span>
//               </Button>
//             </div>
//           </aside>
//         </div>
//       )}

//       {/* Main Content */}
//       <main className="flex-1 flex flex-col bg-slate-50/50">
//         {/* Mobile Header */}
//         <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-200 px-4 py-3 flex items-center justify-between md:hidden">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
//               <BarChart3 className="w-5 h-5 text-white" />
//             </div>
//             <h1 className="font-bold text-lg text-gray-900">SurveyMaster</h1>
//           </div>
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => setIsMobileMenuOpen(true)}
//           >
//             <Menu className="w-5 h-5" />
//           </Button>
//         </header>

//         {/* Page Content */}
//         <div className="flex-1 overflow-auto">
//           {children}
//         </div>
//       </main>
//     </div>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  Plus,
  ClipboardList,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";

// דוגמאות ניווט קשיחות
const navigationItems = [
  {
    title: "דף הבקרה",
    url: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "יצירת סקר",
    url: "/create-survey",
    icon: Plus,
  },
  {
    title: "הסקרים שלי",
    url: "/my-surveys",
    icon: ClipboardList,
  },
];

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex w-full rtl">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-l border-gray-200">
        {/* Header */}
        <div className="border-b border-gray-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-gray-900">SurveyMaster</h2>
            <p className="text-sm text-gray-500">שלום, משתמש</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.title}</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-200 p-4">
          <button className="w-full flex items-center gap-3 text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-xl px-3 py-3">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">התנתק</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-slate-50/50">
        {/* Mobile Header */}
        <header className="bg-white sticky top-0 z-10 border-b border-gray-200 px-4 py-3 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="font-bold text-lg text-gray-900">SurveyMaster</h1>
          </div>
          <button className="text-gray-600">
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">{children}</div>
      </main>
    </div>
  );
}
