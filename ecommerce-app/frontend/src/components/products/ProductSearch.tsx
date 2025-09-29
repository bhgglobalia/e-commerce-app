import { useState } from "react";

interface Props {
  onSearch: (filters: {
    keyword?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    available?: boolean;
  }) => void;
}

export default function ProductSearch({ onSearch }: Props) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [available, setAvailable] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      keyword: keyword || undefined,
      category: category || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      available,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Search..."
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min Price"
        value={minPrice}
        onChange={e => setMinPrice(e.target.value)}
      />
      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice}
        onChange={e => setMaxPrice(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={available}
          onChange={e => setAvailable(e.target.checked)}
        />{" "}
        Only Available
      </label>
      <button type="submit">Search</button>
    </form>
  );
}
