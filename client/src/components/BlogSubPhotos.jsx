function BlogSubPhotos({ photos }) {
  return (
    <div className="sub-photos-list">
      <img src={photos[1]} className="sub-photo" />
      <img src={photos[2]} className="sub-photo" />
      <img src={photos[3]} className="sub-photo" />
    </div>
  );
}

export default BlogSubPhotos;
