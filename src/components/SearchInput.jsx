"use client";

export default function SearchInput({ value, onChange, placeholder = "Search questions..." }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon"> ⌕ </span>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="search-input" />
      {value && (
        <button className="clear-search" onClick={() => onChange("")}> × </button>
      )}
    </div>
  );
}