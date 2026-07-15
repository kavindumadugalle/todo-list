import { BarChart3 } from "lucide-react";

const Overview = ({ done, total }) => {
  return (
    <div className="bg-[#1e293b] border border-slate-800/80 rounded-2xl p-5 mb-8 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5">
          <BarChart3 size={13} className="text-blue-500" />
          Overview
        </h3>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#0f172a] rounded-xl p-3 border border-slate-800/50">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Total Tasks</p>
          <p className="text-white text-xl font-bold">{total}</p>
        </div>
        <div className="bg-[#0f172a] rounded-xl p-3 border border-slate-800/50">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Completed</p>
          <p className="text-emerald-400 text-xl font-bold">{done}</p>
        </div>
        <div className="bg-[#0f172a] rounded-xl p-3 border border-slate-800/50">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Pending</p>
          <p className="text-amber-400 text-xl font-bold">{total - done}</p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
