function Stats({ todos }) {
  const total = todos.length;

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const active = total - completed;


  return (
    <div className="grid grid-cols-3 gap-3 mt-6">

      <div className="bg-white rounded-2xl shadow p-4 text-center">
        <h3 className="text-gray-500 text-sm">
          Total
        </h3>

        <p className="text-2xl font-bold text-blue-600">
          {total}
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow p-4 text-center">
        <h3 className="text-gray-500 text-sm">
          Selesai
        </h3>

        <p className="text-2xl font-bold text-green-600">
          {completed}
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow p-4 text-center">
        <h3 className="text-gray-500 text-sm">
          Aktif
        </h3>

        <p className="text-2xl font-bold text-orange-600">
          {active}
        </p>
      </div>

    </div>
  );
}

export default Stats;