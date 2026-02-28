const Post = require("../models/postModel");
const Like = require("../models/likeModel"); 
const Comment = require("../models/commentModel");

const createPost = async (req, res) => {
  try {
    const { caption, image_url } = req.body;

    if (!caption && !image_url) {
      return res.status(400).json({
        success: false,
        message: "กรุณาใส่ข้อมูลให้ครบ"
      });
    }

    const postId = await Post.createPost(
      req.user.id,
      caption,
      image_url
    );

    res.status(201).json({
      success: true,
      message: "โพสต์สำเร็จ",
      postId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getPosts = async (req, res) => {
  try {
    const currentUserId = req.user?.id || 0;
    const posts = await Post.getAllPosts(currentUserId);

    res.json({
      success: true,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const toggleLike = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id; 

    const result = await Like.toggleLike(userId, postId);
    
    res.json({
      success: true,
      message: result.liked ? "Liked" : "Unliked",
      liked: result.liked
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: "กรุณาใส่ข้อความคอมเมนต์" });
    }

    const commentId = await Comment.addComment(userId, postId, content);
    
    res.status(201).json({
      success: true,
      message: "คอมเมนต์สำเร็จ",
      commentId
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getComments = async (req, res) => {
  try {
    const postId = req.params.id;
    const comments = await Comment.getCommentsByPostId(postId);

    res.json({ success: true, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createPost,
  getPosts,
  toggleLike,
  addComment,
  getComments
};