import { useState } from "react";
import { Check, Pencil, Trash2 } from "lucide-react";

const TodoItem = ({ id, title, description, createdAt, completed, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: title,
    description: description,
  });

  const startEditing = () => {
    setEditForm({
      title: title,
      description: description,
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editForm.title.trim()) return;
    onEdit(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div
      className={`group relative bg-[#1e293b] border rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-2xl ${
        completed
          ? "border-emerald-950/30 opacity-80"
          : "border-slate-800/80 hover:border-slate-700"
      }`}
    >
      {isEditing ? (
        <div className="flex flex-col gap-3">
          <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
            Edit Task
          </h4>
          
          <div>
            <input
              type="text"
              name="title"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              placeholder="Task Title"
              className="w-full bg-[#0f172a] border border-slate-700 focus:border-blue-500 focus:outline-none text-white rounded-xl px-4 py-2 text-base transition-all"
            />
          </div>

          <div>
            <textarea
              rows={2}
              name="description"
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              placeholder="Description"
              className="w-full bg-[#0f172a] border border-slate-700 focus:border-blue-500 focus:outline-none text-white rounded-xl px-4 py-2 text-base transition-all resize-none"
            />
          </div>

          <div className="flex gap-2 mt-2 justify-end">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-slate-700 text-slate-400 hover:text-white rounded-xl text-xs font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!editForm.title.trim()}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-all"
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-4 flex-1 min-w-0">
              <button
                onClick={onToggle}
                className={`mt-1.5 w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
                  completed
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : "border-slate-500 hover:border-emerald-500 bg-transparent"
                }`}
              >
                {completed && (
                  <Check size={14} strokeWidth={3} />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <h3
                  className={`text-xl font-bold truncate transition-all duration-200 ${
                    completed
                      ? "line-through text-slate-500"
                      : "text-white group-hover:text-emerald-300"
                  }`}
                >
                  {title}
                </h3>
                {description && (
                  <p
                    className={`text-base mt-1 line-clamp-2 transition-all duration-200 ${
                      completed ? "text-slate-400 line-through opacity-60" : "text-slate-300"
                    }`}
                  >
                    {description}
                  </p>
                )}
              </div>
            </div>

            <span
              className={`flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full transition-all duration-200 ${
                completed
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
              }`}
            >
              {completed ? "Done" : "Pending"}
            </span>
          </div>

          <div className="my-4 border-t border-slate-800/80" />

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3 text-slate-450 text-xs flex-wrap">
              <span className="text-slate-400">
                Created: <span className="text-slate-300">{new Date(createdAt.replace(' ', 'T')).toLocaleDateString()}</span>
              </span>
              <span className="text-slate-500"># {id}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={startEditing}
                className="flex items-center gap-1.5 text-xs font-medium text-blue-400/80 hover:text-blue-300 bg-blue-500/5 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 px-3 py-1.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <Pencil size={12} />
                <span>Edit</span>
              </button>

              <button
                onClick={onDelete}
                className="flex items-center gap-1.5 text-xs font-medium text-red-400/80 hover:text-red-300 bg-red-500/5 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <Trash2 size={12} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
