function BlogTags({ tags, onTagClick }) {
  return (
    <div className="tag-name-list">
      หมวด
      {tags.map((tag) => (
        <div key={tag}>
        <span
          onClick={() => onTagClick(tag.trim())}
          className="tag-name"
        >
        {tag}
        </span>
        </div>
      ))}
    </div>
  );
}

export default BlogTags;
