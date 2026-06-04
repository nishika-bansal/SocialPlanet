const mongoose = require('mongoose');

// Collection: posts
const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: [true, 'Comment text is required'],
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    // Either text or image (or both) - at least one required (enforced in controller)
    text: {
      type: String,
      trim: true,
      maxlength: [1000, 'Post text cannot exceed 1000 characters'],
      default: '',
    },
    image: {
      type: String, // URL string (Cloudinary or local path)
      default: '',
    },
    // Array of user IDs who liked this post
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    // Store usernames of likers for easy display
    likedBy: [
      {
        type: String,
      },
    ],
    comments: [commentSchema],
  },
  { timestamps: true }
);

// Virtual: total likes count
postSchema.virtual('likesCount').get(function () {
  return this.likes.length;
});

// Virtual: total comments count
postSchema.virtual('commentsCount').get(function () {
  return this.comments.length;
});

postSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Post', postSchema);
