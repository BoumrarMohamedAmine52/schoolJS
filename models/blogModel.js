import mongoose from 'mongoose';

const blogSchema = mongoose.Schema({
  title: {
    type: String,
    required: [true, 'a blog must have a title.'],
  },
  content: {
    type: String,
    required: [true, 'a blog must have a content.'],
  },
  likesCount: {
    type: Number,
    default: 0,
  },
  thumbnail: {
    type: String,
  },
});

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;
