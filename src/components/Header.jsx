function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-xl p-8 text-white mb-6">

      <div className="flex items-center gap-3">
        <span className="text-4xl">
          📝
        </span>

        <h1 className="text-3xl font-bold">
          My Todo List
        </h1>
      </div>


      <p className="mt-3 text-blue-100">
        Atur tugas harianmu dan tetap produktif 🚀
      </p>

    </div>
  );
}

export default Header;