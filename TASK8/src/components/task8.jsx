import  { useRef, useState } from "react";
import "./Task8.css";

function Task8() {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(null);
  const [likes, setLikes] = useState(0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handleComment = () => {
    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile</h2>

        <div className="image-section">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="profile-image"
            />
          ) : (
            <div className="placeholder">
              No Image
            </div>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          hidden
        />

        <button
          className="upload-btn"
          onClick={handleUploadClick}
        >
          Upload Profile Picture
        </button>

        <button
          className="like-btn"
          onClick={handleLike}
        >
          ❤️ Like
        </button>

        <p className="likes">
          Total Likes: {likes}
        </p>

        <div className="comment-section">
          <input
            type="text"
            placeholder="Enter your comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button onClick={handleComment}>
            Add Comment
          </button>
        </div>

        <div className="comments-list">
          {comments.map((item, index) => (
            <p key={index} className="comment">
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Task8;