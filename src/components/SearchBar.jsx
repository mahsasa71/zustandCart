function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Product..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar;