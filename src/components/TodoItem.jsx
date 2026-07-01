import { useState } from "react";

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    if (text.trim() === "") return;

    editTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-4 flex justify-between items-center">

      <div className="flex items-center gap-3 flex-1">

        <button
          type="button"
          onClick={() => toggleTodo(todo.id)}
          className={`w-8 h-8 rounded-full text-white ${
            todo.completed
              ? "bg-green-500"
              : "bg-gray-300"
          }`}
        >
          {todo.completed ? "✓" : ""}
        </button>


        {isEditing ? (
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border rounded-lg px-3 py-2 flex-1"
          />
        ) : (
          <span
            className={
              todo.completed
                ? "line-through text-gray-400 text-lg"
                : "text-lg"
            }
          >
            {todo.text}
          </span>
        )}

      </div>


      <div className="flex gap-2">

        {isEditing ? (
          <button
            type="button"
            onClick={saveEdit}
            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
          >
            Simpan
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
          >
            Edit
          </button>
        )}


        <button
          type="button"
          onClick={() => toggleTodo(todo.id)}
          className="bg-green-500 text-white px-3 py-2 rounded-lg"
        >
          Selesai
        </button>


        <button
          type="button"
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 text-white px-3 py-2 rounded-lg"
        >
          Hapus
        </button>

      </div>

    </div>
  );
}

export default TodoItem;