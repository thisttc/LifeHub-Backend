const db = require("../configs/database");

const createPost = async (userId, caption, imageUrl) => {
  const [result] = await db.execute(
    "INSERT INTO posts (user_id, caption, image_url) VALUES (?, ?, ?)",
    [userId, caption, imageUrl]
  );
  return result.insertId;
};

const getAllPosts = async (currentUserId) => {
  const [rows] = await db.execute(`
    SELECT 
      posts.*, 
      users.username, 
      users.profile_image,
      (SELECT COUNT(*) FROM likes WHERE post_id = posts.id) AS like_count,
      (SELECT COUNT(*) FROM comments WHERE post_id = posts.id) AS comment_count,
      EXISTS(SELECT 1 FROM likes WHERE post_id = posts.id AND user_id = ?) AS is_liked
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.deleted_at IS NULL
    ORDER BY posts.created_at DESC
  `, [currentUserId || 0]);

  return rows.map(row => ({
    ...row,
    is_liked: !!row.is_liked
  }));
};

module.exports = {
  createPost,
  getAllPosts
};