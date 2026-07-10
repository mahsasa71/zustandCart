function CategoryFilter({
  categories,
  selected,
  setSelected,
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">

      <button
        onClick={() => setSelected("all")}
        className={`px-4 py-2 rounded ${
          selected === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`px-4 py-2 rounded ${
            selected === category
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;