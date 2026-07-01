import TodoItem from "./TodoItem";

function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
  editTodo
}) {

  if (todos.length === 0) {
    return (
      <div className="mt-6 bg-white rounded-2xl shadow p-8 text-center">

        <div className="text-5xl mb-3">
          📝
        </div>

        <h2 className="text-xl font-bold text-gray-700">
          Belum ada tugas
        </h2>

        <p className="text-gray-500 mt-2">
          Tambahkan tugas baru agar mulai produktif.
        </p>

      </div>
    );
  }


  return (
    <div className="mt-6">

      {todos.map((todo) => (

        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

      ))}

    </div>
  );
}

export default TodoList;