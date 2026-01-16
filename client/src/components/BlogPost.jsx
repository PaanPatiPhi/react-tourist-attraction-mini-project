import axios from "axios";
import { useState, useEffect } from "react";
import BlogCard from "./BlogCard";

function BlogPost({ keyword, onTagClick }) {
  const [blogs, setBlogs] = useState([]);

  async function getData() {
    console.log(keyword);
    const response = await axios.get(
      `http://localhost:4001/trips?keywords=${keyword}`
    );
    console.log(response.data.data)
    setBlogs(response.data.data);
  }

  useEffect(() => {
    getData();
  }, [keyword]);

  return (
    <div className="blog-list">
      {blogs.map((blog) => (
        <BlogCard key={blog.eid} blog={blog} onTagClick={onTagClick} />
      ))}
    </div>
  );
}

export default BlogPost;
