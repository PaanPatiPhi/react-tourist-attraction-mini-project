import BlogTags from "./BlogTags";
import BlogSubPhotos from "./BlogSubPhotos";
import CopyButton from "./CopyButton";

function BlogCard({ blog, onTagClick }) {
  return (
    <div className="blog-card">
      <img src={blog.photos[0]} className="main-photo" />

      <div>
        <a href={blog.url} target="_blank" className="blog-title">
          {blog.title}
        </a>

        <p>
          {blog.description.length > 100
            ? blog.description.slice(0, 100) + "..."
            : blog.description}
        </p>

        <a href={blog.url} target="_blank" className="read-more">
          อ่านต่อ
        </a>

        <BlogTags tags={blog.tags} onTagClick={onTagClick} />
        <BlogSubPhotos photos={blog.photos} />
      </div>

      <CopyButton url={blog.url} />
    </div>
  );
}

export default BlogCard;
