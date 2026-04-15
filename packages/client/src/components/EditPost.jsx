/**
 * Component to house the dedicated editing interface when trying to change a
 * post that already exists.
 *
 * @author Javier A. Rodillas
 */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import useStore from '../store';

function EditPost(props) {
  const { postID } = useParams(); // Use Params HOOK
  const fetchPost = useStore(({ postSlice }) => postSlice.fetchPost);
  const updatePost = useStore(({ postSlice }) => postSlice.updatePost);
  const deletePost = useStore(({ postSlice }) => postSlice.deletePost);
  const current = useStore(({ postSlice }) => postSlice.current);
  const navigate = useNavigate();

  // Local state for the post that we are currently editing
  const [editedPost, setEditedPost] = useState(current);

  // Fetch a new post every time we select a new post
  useEffect(() => {
    fetchPost(postID);
  }, [postID]);

  //   Updating our edited post every time we change the current post
  useEffect(() => {
    setEditedPost(current);
  }, [current]);

  // Function to be executed on submission of a new post
  const handleSubmit = async (e) => {
    // Don't refresh the page
    e.preventDefault();

    // When we submit, update our changes in our edited post
    await updatePost({
      id: postID,
      ...editedPost,
    });

    // Automatically go back to normal (view only) post view
    navigate(`/posts/${postID}`);
  };

  //   Updating only whichever field was changed
  const handleChange = (e) => {
    setEditedPost((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Deleting a post
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await deletePost(postID);
      navigate('/'); // Navigate back to home after deletion
    }
  };

  //   Making sure that we have loaded the post we want to edited
  if (!current) {
    return <div className="loading-screen">Loading</div>;
  }

  return (
    <div className="edit-post">

      <h1 className="page-title">Edit Post</h1>

      <form className="edit-post-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          value={editedPost.title || ''}
          onChange={handleChange}
          placeholder="Title"
        />

        <textarea
          name="content"
          value={editedPost.content || ''}
          onChange={handleChange}
          placeholder="Content (markdown supported)"
        />

        <input
          type="text"
          name="tags"
          value={Array.isArray(editedPost.tags) ? editedPost.tags.join(', ') : editedPost.tags || ''}
          onChange={handleChange}
          placeholder="Tags (comma-separated)"
        />

        <input
          type="text"
          name="coverUrl"
          value={editedPost.coverUrl || ''}
          onChange={handleChange}
          placeholder="Cover Image URL"
        />

        <div className="button-group">

          <button
            type="submit"
            className="edit-button"
          >Save Changes
          </button>

          <button
            type="button"
            className="edit-button"
            onClick={handleDelete}
          >
            Delete Post
          </button>

          <button
            type="button"
            id="bruh"
            className="edit-button cancel"
            onClick={() => navigate(`/posts/${postID}`)}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditPost;
