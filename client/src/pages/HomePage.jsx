import { useState } from "react";
import SearchBar from "../components/SearchBar";
import BlogPost from "../components/BlogPost";

function HomePage() {
  let [searchText, setSearchText] = useState("");
  
const updateSearch = (newValue) => {
  setSearchText((prev) => {
    const currentValue = prev
      .split(" ")
      .filter(Boolean); 

    if (currentValue.includes(newValue)) return prev;

    return [...currentValue, newValue].join(" ");
  });
};

  return (
    <div>
      <h1>เที่ยวไหนดี</h1>
      <SearchBar value={searchText} onSearch={setSearchText} />
      <BlogPost keyword={searchText} onTagClick={updateSearch} />
    </div>
  );
}

export default HomePage;
