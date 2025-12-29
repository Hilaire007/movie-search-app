import React, { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce.js";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
}) {
  const [local, setLocal] = useState(value || "");
  const debounced = useDebounce(local, 400);

  useEffect(() => {
    onChange(debounced);
  }, [debounced, onChange]);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  return (
    <div className="searchbar">
      <input
        type="search"
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        placeholder={placeholder}
        aria-label="Search movies"
      />
      <button onClick={() => onChange(local)}>Search</button>
    </div>
  );
}
