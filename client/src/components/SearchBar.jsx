import { useState } from "react";
import { useParams } from "react-router-dom";

function SearchBar({ value, onSearch }) {
  return (
    <div className="search-bar-box">
      <p className="search-bar-title">ค้นหาที่เที่ยว</p>
      <input
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกันน..."
        value={value}
        onChange={(e) => onSearch(e.target.value)}
        className="search-bar"
      />
    </div>
  );
}

export default SearchBar;
