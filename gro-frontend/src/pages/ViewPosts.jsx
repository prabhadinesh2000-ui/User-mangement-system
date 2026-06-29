import { useEffect, useMemo, useState } from "react";
import { viewPost } from "../services/post/postService";
import { toggleLike,addcomment } from "../services/post/postService";
import {
  FaHeart,
  FaRegHeart,
  FaRegCommentDots,
  FaPaperPlane,
} from "react-icons/fa"; //ad

import "./ViewPosts.css";

function ViewPosts() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({});
  const [commentText, setCommentText] = useState({});

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("latest");

  const user = JSON.parse(sessionStorage.getItem("user"));
  const userEmail = user?.email;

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

              // Clear the input after successful save
              setCommentText((prev) => ({
                ...prev,
                [postId]: "",
              }));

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

          {/* <div className="post-buttons">
            <button>👍 Like</button>

            <button
              onClick={() => {
                setShowLikes(showLikes === post.id ? null : post.id);
              }}
            >
              View Likes
            </button>

            <button
              onClick={() => {
                setExpandedPost(expandedPost === post.id ? null : post.id);
              }}
            >
              {expandedPost === post.id ? "Hide Comments" : "Show Comments"}
            </button>
          </div> */}

          {/* <div className="post-actions">

  <div
    className="action-item"
    onClick={() => handleLike(post)}
  >
    {likedPosts[post.id] ? (
      <FaHeart className="heart-filled" />
    ) : (
      <FaRegHeart className="heart-outline" />
    )}
  </div>

  <div
    className="action-item"
    onClick={() =>
      setExpandedPost(
        expandedPost === post.id
          ? null
          : post.id
      )
    }
  >
    <FaRegCommentDots className="comment-icon" />
  </div>

  <div
    className="action-item"
    onClick={() =>
      setShowLikes(
        showLikes === post.id
          ? null
          : post.id
      )
    }
  >
    <span className="view-like-text">
      View Likes
    </span>
  </div>

          </div> */}

          <div className="post-actions">
            {/* Like */}
            {/* <div className="action-item" onClick={() => handleLike(post)}>
             */}
             <div className="action-item" onClick={() => handleLike(post.id)}>
              {post.likedUsers?.includes(userEmail) ? (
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

              <span className="action-count">{post.comments?.length || 0}</span>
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
          </div>

          {showLikes === post.id && (
            <div className="likes-box">
              <h4>Liked By</h4>

              {post.likedUsers.map((user, index) => (
                <p key={index}> {user}</p>
              ))}
            </div>
          )}

          {/* {expandedPost === post.id && (
            // <div className="comment-box">
            //   {post.comments.map((comment) => (
                

                
            //     <div className="comment" key={comment.id}>
            //       <strong>{comment.user}</strong>

            //       <small>{comment.time}</small>

            //       <p>{comment.comment}</p>
            //     </div>
            //   ))}
            // </div>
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
    onClick={() =>
      handleComment(post.id)
    }
  />

</div>
          )} */}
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

// import { useEffect, useMemo, useState } from "react";
// import {
//   FaHeart,
//   FaRegHeart,
//   FaRegCommentDots,
//   FaPaperPlane,
// } from "react-icons/fa";

// import { viewPost } from "../services/post/postService";
// import "./ViewPosts.css";

// function ViewPosts() {
//   const [posts, setPosts] = useState([]);

//   const [search, setSearch] = useState("");

//   const [sort, setSort] = useState("latest");

//   const [expandedPost, setExpandedPost] = useState(null);

//   const [showLikes, setShowLikes] = useState(null);

//   // Like Status
//   const [likedPosts, setLikedPosts] = useState({});

//   // Comment Input
//   const [commentText, setCommentText] = useState({});

//   // -------------------------
//   // Fetch Posts
//   // -------------------------
//   const fetchPosts = async () => {
//     try {
//       const data = await viewPost();

//       setPosts(data.data);

//       // Initialize Like Status
//       const likeState = {};

//       data.data.forEach((post) => {
//         likeState[post.id] = post.isLiked || false;
//       });

//       setLikedPosts(likeState);

//       console.log(data.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   // -------------------------
//   // Search & Sort
//   // -------------------------
//   const filteredPosts = useMemo(() => {
//     let data = [...posts];

//     data = data.filter(
//       (post) =>
//         post.title.toLowerCase().includes(search.toLowerCase()) ||
//         post.post_by.toLowerCase().includes(search.toLowerCase())
//     );

//     if (sort === "latest") {
//       data.reverse();
//     }

//     return data;
//   }, [posts, search, sort]);

//   // -------------------------
//   // Like / Unlike
//   // -------------------------
//   const handleLike = async (post) => {
//     try {
//       // ==========================
//       // CALL YOUR LIKE API HERE
//       // await likePost(post.id);
//       // await unlikePost(post.id);
//       // ==========================

//       setLikedPosts((prev) => ({
//         ...prev,
//         [post.id]: !prev[post.id],
//       }));

//       setPosts((prev) =>
//         prev.map((item) =>
//           item.id === post.id
//             ? {
//                 ...item,
//                 likes: likedPosts[post.id]
//                   ? item.likes - 1
//                   : item.likes + 1,
//               }
//             : item
//         )
//       );
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // -------------------------
//   // Add Comment
//   // -------------------------
//   const handleComment = async (postId) => {
//     if (!commentText[postId]) return;

//     try {
//       // ===============================
//       // CALL ADD COMMENT API HERE
//       //
//       // await addComment({
//       //      postId,
//       //      comment: commentText[postId]
//       // });
//       // ===============================

//       console.log(
//         "Comment Added",
//         postId,
//         commentText[postId]
//       );

//       setCommentText((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       // Optional
//       // fetchPosts();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//   <div className="posts-page">
//     <div className="post-header">
//       <h2>Posts</h2>

//       <div className="post-filter">
//         <input
//           type="text"
//           placeholder="Search Post..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select
//           value={sort}
//           onChange={(e) => setSort(e.target.value)}
//         >
//           <option value="latest">Latest</option>
//           <option value="oldest">Oldest</option>
//         </select>
//       </div>
//     </div>

//     {filteredPosts.map((post) => (
//       <div className="post-card" key={post.id}>
//         {/* Top */}

//         <div className="post-top">
//           <div>
//             <h3>{post.post_by}</h3>

//             <span>{post.created_at}</span>
//           </div>
//         </div>

//         {/* Title */}

//         <h2 className="post-title">{post.title}</h2>

//         {/* Description */}

//         <p className="post-description">
//           {post.description}
//         </p>

//         {/* Counts */}

//         <div className="post-counts">
//           <span>❤️ {post.likes}</span>

//           <span>
//             💬 {post.comments?.length || 0}
//           </span>
//         </div>

//         {/* Instagram Actions */}

//         <div className="post-actions">

//           {/* Like */}

//           <div
//             className="action-item"
//             onClick={() => handleLike(post)}
//           >
//             {likedPosts[post.id] ? (
//               <FaHeart className="heart-filled" />
//             ) : (
//               <FaRegHeart className="heart-outline" />
//             )}

//             <span>
//               {likedPosts[post.id]
//                 ? "Unlike"
//                 : "Like"}
//             </span>
//           </div>

//           {/* Comment */}

//           <div
//             className="action-item"
//             onClick={() =>
//               setExpandedPost(
//                 expandedPost === post.id
//                   ? null
//                   : post.id
//               )
//             }
//           >
//             <FaRegCommentDots
//               className="comment-icon"
//             />

//             <span>Comment</span>
//           </div>

//           {/* View Likes */}

//           <div
//             className="action-item"
//             onClick={() =>
//               setShowLikes(
//                 showLikes === post.id
//                   ? null
//                   : post.id
//               )
//             }
//           >
//             👥

//             <span>View Likes</span>
//           </div>
//         </div>

//         {/* Likes */}

//         {showLikes === post.id && (
//           <div className="likes-box">
//             <h4>Liked By</h4>

//             {post.likedUsers?.length > 0 ? (
//               post.likedUsers.map(
//                 (user, index) => (
//                   <p key={index}>
//                     ❤️ {user}
//                   </p>
//                 )
//               )
//             ) : (
//               <p>No Likes Yet</p>
//             )}
//           </div>
//         )}

//         {/* Comments */}

//         {expandedPost === post.id && (
//           <div className="comment-box">

//             {post.comments?.length > 0 ? (
//               post.comments.map(
//                 (comment, index) => (
//                   <div
//                     className="comment"
//                     key={index}
//                   >
//                     <strong>
//                       {comment.user}
//                     </strong>

//                     <small>
//                       {comment.time}
//                     </small>

//                     <p>
//                       {comment.comment}
//                     </p>
//                   </div>
//                 )
//               )
//             ) : (
//               <p>No Comments Yet</p>
//             )}

//             {/* Add Comment */}

//             <div className="comment-input">

//               <input
//                 type="text"
//                 placeholder="Write a comment..."
//                 value={
//                   commentText[post.id] || ""
//                 }
//                 onChange={(e) =>
//                   setCommentText({
//                     ...commentText,
//                     [post.id]:
//                       e.target.value,
//                   })
//                 }
//               />

//               <FaPaperPlane
//                 className="send-icon"
//                 onClick={() =>
//                   handleComment(post.id)
//                 }
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     ))}
//   </div>
// );

// }
// export default ViewPosts;
