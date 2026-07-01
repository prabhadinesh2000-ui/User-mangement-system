import { useEffect, useMemo, useState } from "react";
import { viewPost } from "../services/post/postService";
import { toggleLike, addcomment, deletePost } from "../services/post/postService";
import {
  FaHeart,
  FaRegHeart,
  FaRegCommentDots,
  FaPaperPlane,
} from "react-icons/fa";

import "./ViewPosts.css";

function ViewPosts() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({});
  const [commentText, setCommentText] = useState({});

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("latest");

  const user = JSON.parse(sessionStorage.getItem("user"));
  const currentuser = user?.email;

  const fetchPosts = async () => {
    try {
      const data = await viewPost();
      setPosts(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const [expandedPost, setExpandedPost] = useState(null);

  const [showLikes, setShowLikes] = useState(null);

  const filteredPosts = useMemo(() => {
    let data = [...posts];

    data = data.filter(
      (post) =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.post_by.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "latest") {
      data.reverse();
    }

    return data;
  }, [posts, search, sort]);

  const handleLike = async (postId) => {
    try {
      const user = JSON.parse(sessionStorage.getItem("user"));

      const payload = {
        postId: postId,
        userId: user.userId,
      };

      await toggleLike(payload);

      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleComment = async (postId) => {
    try {
      const user = JSON.parse(sessionStorage.getItem("user"));

      const payload = {
        postId: postId,
        userId: user.userId,
        comment: commentText[postId],
      };

      await addcomment(payload);


      setCommentText((prev) => ({
        ...prev,
        [postId]: "",
      }));

      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (postId) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this post?"
      );
      if (!confirmDelete) return;

      const user = JSON.parse(sessionStorage.getItem("user"));
    const payload = {
        postId: postId,
        userId: user.userId,
      };


      await deletePost(payload);

      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="posts-page">
      <div className="post-header">
        <h2>Posts</h2>

        <div className="post-filter">
          <input
            type="text"
            placeholder="Search Post..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="latest">Latest</option>

            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      {filteredPosts.map((post) => (
        <div className="post-card" key={post.id}>
          <div className="post-top">
            <div>
              <h3>👤{post.post_by}</h3>

              <span>{post.created_at}</span>
            </div>
          </div>

          <h2 className="post-title">{post.title}</h2>

          <p className="post-description">{post.description}</p>

          <div className="post-actions">
            {/* Like */}
            <div className="action-item" onClick={() => handleLike(post.id)}>
              {post.likedUsers?.includes(currentuser) ? (
                <FaHeart className="heart-filled" />
              ) : (
                <FaRegHeart className="heart-outline" />
              )}

              <span className="action-count">{post.likes}</span>
            </div>

            {/* Comment */}
            <div
              className="action-item"
              onClick={() =>
                setExpandedPost(expandedPost === post.id ? null : post.id)
              }
            >
              <FaRegCommentDots className="comment-icon" />

              <span className="action-count">
                {post.comments?.length || 0}
              </span>
            </div>

            {/* View Likes */}
            <div
              className="action-item"
              onClick={() =>
                setShowLikes(showLikes === post.id ? null : post.id)
              }
            >
              👥
              <span className="view-like-text">View Likes</span>
            </div>

            {/* Delete Post — only visible to the post owner */}
            {post.post_by_email === currentuser && (
              <div
                className="action-item delete-item"
                onClick={() => handleDelete(post.id)}
              >
                🗑️
                <span className="view-like-text">Delete</span>
              </div>
            )}
          </div>

          {showLikes === post.id && (
            <div className="likes-box">
              <h4>Liked By</h4>

              {post.likedUsers.map((user, index) => (
                <p key={index}> {user}</p>
              ))}
            </div>
          )}

          {expandedPost === post.id && (
            <div className="comment-box">
              {post.comments.map((comment) => (
                <div className="comment" key={comment.id}>
                  <strong>{comment.user}</strong>

                  <small>{comment.time}</small>

                  <p>{comment.comment}</p>
                </div>
              ))}

              <div className="comment-input">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText[post.id] || ""}
                  onChange={(e) =>
                    setCommentText({
                      ...commentText,
                      [post.id]: e.target.value,
                    })
                  }
                />

                <FaPaperPlane
                  className="send-icon"
                  onClick={() => handleComment(post.id)}
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ViewPosts;





