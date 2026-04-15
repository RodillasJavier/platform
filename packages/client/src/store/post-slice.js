import axios from 'axios';
import { toast } from 'react-toastify';

const ROOT_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090/api';
const API_KEY = '?key=javier_rodillas';

export default function createPostSlice(set, get) {
  return {
    all: [],
    current: {},

    // GET single post
    fetchPost: async (id) => {
      // takes the ID of the post to fetch from router params
      try {
        const response = await axios.get(`${ROOT_URL}/posts/${id}${API_KEY}`);

        set(
          ({ postSlice }) => { postSlice.current = response.data; },
          false,
          'posts/fetchPost',
        );
      } catch (error) {
        toast.error(`Failed to fetch post: ${error.message}`);
        get().errorSlice.newError(error.message);
      }
    },

    // GET all posts
    fetchAllPosts: async () => {
      // would need pagination but for now we'll just get them all
      try {
        const response = await axios.get(`${ROOT_URL}/posts${API_KEY}`);

        set(
          ({ postSlice }) => { postSlice.all = response.data; },
          false,
          'posts/fetchAllPosts',
        );
      } catch (error) {
        toast.error(`Failed to fetch post: ${error.message}`);
        get().errorSlice.newError(error.message);
      }
    },

    // PUT -> Update an existing post
    updatePost: async (post) => {
    // takes in updated data (could include the ID of the post to update in
    // the post object or add a separate parameter
      try {
        const response = await axios.put(`${ROOT_URL}/posts/${post.id}${API_KEY}`, post);

        set(
          ({ postSlice }) => { postSlice.current = response.data; },
          false,
          'posts/updatePost',
        );
      } catch (error) {
        toast.error(`Failed to fetch post: ${error.message}`);
        get().errorSlice.newError(error.message);
      }
    },

    // POST -> Create a new post
    // takes in new post data (no id)
    createPost: async (post) => {
      try {
        const response = await axios.post(`${ROOT_URL}/posts${API_KEY}`, post);

        set(
          ({ postSlice }) => {
            postSlice.all = [...postSlice.all, response.data];
            postSlice.current = response.data;
          },
          false,
          'posts/createPost',
        );

        return response.data;
      } catch (error) {
        toast.error(`Failed to fetch post: ${error.message}`);
        return null;
      }
    },

    // DELETE -> Remove a post
    // takes id of the post to delete
    deletePost: async (id) => {
      try {
        await axios.delete(`${ROOT_URL}/posts/${id}${API_KEY}`);

        set(
          ({ postSlice }) => {
            postSlice.all = postSlice.all.filter((post) => post.id !== id);
            if (postSlice.current.id === id) {
              postSlice.current = {};
            }
          },
          false,
          'posts/deletePost',
        );
      } catch (error) {
        toast.error(`Failed to fetch post: ${error.message}`);
        get().errorSlice.newError(error.message);
      }
    },
  };
}
