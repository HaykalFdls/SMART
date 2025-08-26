import { useState } from "react";
import { ChevronDown, ChevronRight, ArrowLeftCircle } from "lucide-react";
import SidebarItem from "./sidebaritem";

const menuItems = [
  { title: "Dashboard" },
  { title: "Risk Integration", children: ["Submenu 1", "Submenu 2"] },
  { title: "Credit & Investment Risk", children: ["Submenu 1", "Submenu 2"] },
  { title: "Liquidity, Market & Imbal Hasil Risk", children: ["Submenu A", "Submenu B"] },
  { title: "Operational Risk", children: ["Option 1", "Option 2"] },
  { title: "IT Risk Management", children: ["Security", "Infrastructure"] },
  { title: "Business Continuity Management System (BCMS)", children: ["Policy", "Plan"] },
  { title: "Regulation Update" },
  { title: "Governance, Risk, & Compliance" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`h-screen bg-slate-800 text-white transition-all duration-300 ${collapsed ? "w-16" : "w-64"} flex flex-col`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 font-bold text-lg border-b border-slate-700">
        {!collapsed && <span>SMART</span>}
        <button onClick={() => setCollapsed(!collapsed)} className="p-1 rounded-full bg-slate-700 hover:bg-slate-600">
          <ArrowLeftCircle className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto">
        {menuItems.map((item, idx) => (
          <SidebarItem key={idx} item={item} collapsed={collapsed} />
        ))}
      </nav>
    </div>
  );
}
