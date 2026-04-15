import Post from '../models/post_model';

export async function createPost(postFields) {
  try {
    // await creating a post
    const newPost = new Post();
    newPost.title = postFields.title;
    newPost.tags = postFields.tags;
    newPost.content = postFields.content;
    newPost.coverUrl = postFields.coverUrl;
    const savedPost = await newPost.save();

    // return post
    return savedPost;
  } catch (error) {
    throw new Error(`Error creating post: ${error}`);
  }
}

export async function getPosts() {
  try {
    // await finding posts
    const posts = await Post.find();
    // return posts
    return posts;
  } catch (error) {
    throw new Error(`Error getting posts: ${error}`);
  }
}

export async function getPost(id) {
  try {
    // await finding one post
    const post = await Post.findById(id);
    // return post
    return post;
  } catch (error) {
    throw new Error(`Error getting post: ${error}`);
  }
}

export async function deletePost(id) {
  try {
    // await deleting a post
    const deletedPost = await Post.findByIdAndDelete(id);
    // return confirmation
    return deletedPost;
  } catch (error) {
    throw new Error(`Error deleting post: ${error}`);
  }
}

export async function updatePost(id, postFields) {
  try {
    // await updating a post by id
    const updatedPost = await Post.findByIdAndUpdate(id, postFields, { new: true });
    // return *updated* post
    return updatedPost;
  } catch (error) {
    throw new Error(`Error updating post: ${error}`);
  }
}
