import { useEffect, useState } from "react";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("todos") || "[]");
    setTodos(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (edit) {
      const updated = todos.map((todo) =>
        todo.id === edit ? { ...todo, text } : todo
      );
      setTodos(updated);
      setEdit(null);
    } else {
      setTodos([...todos, { id: Date.now(), text }]);
    }
    setText("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEdit(todo.id);
  };

  return (
    <div className="min-h-screen bg-[url('/215595.gif')] bg-cover bg-no-repeat bg-center flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-black/30 backdrop-blur-lg border border-cyan-400/20 rounded-2xl shadow-xl p-6">

        <h1 className="text-2xl font-bold text-cyan-300 mb-4 text-center drop-shadow-lg">
          Todo App
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            type="text"
            placeholder="New task"
            className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-cyan-200/60 outline-none focus:ring-2 focus:ring-cyan-400 border border-white/10"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-cyan-500/80 hover:bg-cyan-500 text-white font-semibold rounded-lg"
          >
            {edit ? "Save" : "Add"}
          </button>
        </form>

        <div className="space-y-3 max-h-72 overflow-y-auto pr-2
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-cyan-400/40
          [&::-webkit-scrollbar-thumb:hover]:bg-cyan-400/80
          [&::-webkit-scrollbar-track]:bg-transparent">
          {todos.length === 0 && (
            <p className="text-cyan-200/70 text-center">No tasks</p>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between bg-white/10 border border-cyan-400/20 p-3 rounded-lg backdrop-blur-sm"
            >
              <span className="text-white drop-shadow">{todo.text}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(todo)}
                  className="px-2 py-1 bg-yellow-400/80 hover:bg-yellow-500 rounded"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="px-2 py-1 bg-red-500/80 hover:bg-red-600 rounded"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;