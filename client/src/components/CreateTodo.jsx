import { useState } from "react";
import { Plus, X } from "lucide-react";
import { createTodo } from "../services/todoService";

const CreateTodo = ({ onClose, onRefresh }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.title) return;
    try {
      const res = await createTodo(form);
      if (res.success) {
        if (onRefresh) onRefresh();
        onClose();
      } else {
        alert(res.message || "Failed to create task.");
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl shadow-2xl shadow-black/40 w-full max-w-md p-6">

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Plus size={18} />
            </div>
            <div>
              <h2 className="text-white text-lg font-bold leading-none">
                Create New Task
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white hover:bg-slate-700 w-8 h-8 rounded-lg flex items-center justify-center transition-all"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-4">

          <div>
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5 block">
              Task Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Fix login bug..."
              className="w-full bg-[#0f172a] border border-slate-700 hover:border-blue-700/50 focus:border-blue-500 focus:outline-none text-white placeholder-slate-600 rounded-xl px-4 py-2.5 text-sm transition-all"
            />
          </div>

          <div>
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5 block">
              Description
            </label>
            <textarea
              rows={3}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add more details about this task..."
              className="w-full bg-[#0f172a] border border-slate-700 hover:border-blue-700/50 focus:border-blue-500 focus:outline-none text-white placeholder-slate-600 rounded-xl px-4 py-2.5 text-sm transition-all resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm font-medium transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!form.title}
            className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition-all"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTodo;
