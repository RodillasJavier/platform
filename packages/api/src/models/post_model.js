/**
 * Data model for a *Post* on our CRUD app
 */

import mongoose, { Schema } from 'mongoose';

// create a PostSchema with a title field
const PostSchema = new Schema({
  title: String,
  tags: [String],
  content: String,
  coverUrl: String,
}, {
  // create PostModel class from schema
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
  timestamps: true,
});

// Compiles the schema ^ above ^ into a model named 'Room'
const PostModel = mongoose.model('Post', PostSchema);

export default PostModel;
