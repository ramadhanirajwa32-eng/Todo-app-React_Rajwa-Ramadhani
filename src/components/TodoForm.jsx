import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    addTodo(input);

    setInput("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-2xl shadow-lg flex gap-3"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tambahkan tugas baru..."
        className="
          flex-1
          border
          rounded-xl
          px-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />

      <button
        type="submit"
        className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          rounded-xl
          font-semibold
          transition
        "
      >
        + Tambah
      </button>
    </form>
  );
}

export default TodoForm;