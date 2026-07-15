import { useState, useEffect } from "react";
import { PlusCircle } from "lucide-react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import TodoItem from "../components/TodoItem";
import CreateTodo from "../components/CreateTodo";
import Overview from "../components/Overview";
import { getTodos, updateTodo, deleteTodo } from "../services/todoService";

const Index = () => {
  const [todos, setTodos] = useState([]);
  const [showCreate, setShowCreate] = useState(false);

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      if (Array.isArray(data)) {
        setTodos(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleToggle = async (id) => {
    try {
      const res = await updateTodo(id, {});
      if (res.success) {
        setTodos((prev) =>
          prev.map((todo) => (todo.id === id ? { ...todo, completed: res.completed } : todo))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (id, updatedFields) => {
    try {
      const res = await updateTodo(id, updatedFields);
      if (res.success) {
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === id
              ? {
                  ...todo,
                  title: res.title,
                  description: res.description,
                }
              : todo
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteTodo(id);
      if (res.success) {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const done = todos.filter((todo) => Number(todo.completed) === 1).length;
  const total = todos.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1120] text-slate-200">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10 relative">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white text-2xl font-bold tracking-tight">My Tasks</h2>
          <button
            onClick={() => setShowCreate(true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 flex items-center gap-2 text-sm"
          >
            <PlusCircle size={16} />
            New Task
          </button>
        </div>

        <Overview done={done} total={total} />

        <div className="flex flex-col gap-3">
          {todos.length === 0 ? (
            <p className="text-slate-400 text-center py-6">No tasks yet. Create one!</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                id={todo.id}
                title={todo.title}
                description={todo.description}
                createdAt={todo.created_at}
                completed={Number(todo.completed) === 1}
                onToggle={() => handleToggle(todo.id)}
                onDelete={() => handleDelete(todo.id)}
                onEdit={(updatedFields) => handleEdit(todo.id, updatedFields)}
              />
            ))
          )}
        </div>
      </main>

      <Footer />

      {showCreate && (
        <CreateTodo
          onClose={() => setShowCreate(false)}
          onRefresh={fetchTodos}
        />
      )}
    </div>
  );
};

export default Index;
