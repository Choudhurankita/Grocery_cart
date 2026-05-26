interface Props {
  category: string;
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  sortOrder: string;
  setSortOrder: React.Dispatch<React.SetStateAction<string>>;
}

const FilterSort = ({
  category,
  setCategory,
  sortOrder,
  setSortOrder,
}: Props) => {
  return (
    <div className="flex flex-wrap gap-4">
      <select
        className="border p-2 rounded-lg"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
        <option value="Bakery">Bakery</option>
        <option value="Grains">Grains</option>
        <option value="Protein">Protein</option>
      </select>

      <select
        className="border p-2 rounded-lg"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
    </div>
  );
};

export default FilterSort;