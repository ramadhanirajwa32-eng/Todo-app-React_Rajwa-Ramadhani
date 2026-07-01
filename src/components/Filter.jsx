function Filter({ filter, setFilter }) {
  return (
    <div className="flex gap-3 mt-6 mb-4">

      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded-lg ${
          filter === "all"
            ? "bg-blue-500 text-white"
            : "bg-white"
        }`}
      >
        Semua
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-4 py-2 rounded-lg ${
          filter === "active"
            ? "bg-blue-500 text-white"
            : "bg-white"
        }`}
      >
        Belum Selesai
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded-lg ${
          filter === "completed"
            ? "bg-blue-500 text-white"
            : "bg-white"
        }`}
      >
        Selesai
      </button>

    </div>
  );
}

export default Filter;