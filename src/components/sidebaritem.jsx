import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

export default function SidebarItem({ item, collapsed }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => item.children && setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-2 text-left hover:bg-slate-700 transition"
      >
        <span>{item.title}</span>
        {item.children &&
          (open ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
      </button>
      {item.children && open && (
        <div className="ml-6 text-sm text-slate-300">
          {item.children.map((child, i) => (
            <div key={i} className="py-1 hover:text-white cursor-pointer">
              {child}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
