import { Rocket } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0f172a] border-t border-blue-900/50 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.svg" 
            alt="TodoList Logo" 
            className="w-5 h-5 object-contain"
          />
          <span className="text-white font-extrabold text-base">
            Todo<span className="text-blue-400">List</span>
          </span>
        </div>

        <p className="text-slate-300 text-sm text-center flex items-center justify-center gap-1.5">
          <Rocket size={14} className="text-blue-400 animate-pulse" />
          <span>
            Plan it. Do it.
          </span>
        </p>

        <p className="text-slate-400 text-xs">
          © {year} TodoList. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
