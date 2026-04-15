/**
 * The component that gets loaded when you want to see the full rendered
 * contents of a single post.
 *
 * @author: Javier A. Rodillas
 *
 * @field id        -> Unique ID/key for each post
 * @field title     -> Title of each post
 * @field tags      -> Tags associated with each post
 * @field coverUrl  -> Link to the image on the front of the posts
 */

import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import Markdown from 'react-markdown';
import useStore from '../store';

function Post(props) {
  const { postID } = useParams(); // Use Params HOOK
  const fetchPost = useStore(({ postSlice }) => postSlice.fetchPost);
  const current = useStore(({ postSlice }) => postSlice.current);
  const navigate = useNavigate();

  //   Fetch a new post every time we select a new post
  useEffect(() => {
    fetchPost(postID);
  }, [postID]);

  // Helper function to handle tags
  const renderTags = (tags) => {
    if (!tags) return null;

    // Handle array of tags
    if (Array.isArray(tags)) {
      return tags.map((tag) => (
        <span className="tag" key={tag}>
          {tag}
        </span>
      ));
    }

    // Handle comma-separated string of tags
    if (typeof tags === 'string') {
      return tags.split(',').map((tag) => (
        <span className="tag" key={tag.trim()}>
          {tag.trim()}
        </span>
      ));
    }

    return null;
  };

  //   Making sure that we have loaded the post we want to look at
  if (!current) {
    return <div className="loading-screen">Loading</div>;
  }

  return (
    <div className="post-detail">

      <div className="image-container">
        <img src={current.coverUrl} alt={current.title} />
      </div>

      <div className="post-content">

        <h1 className="post-title">{current.title}</h1>

        <div className="tags-button-container">
          <div className="tags-container">
            {renderTags(current.tags)}
          </div>

          <button
            id="edit-post-button"
            type="button"
            onClick={() => navigate(`/posts/${postID}/edit`)}
          >
            Edit Post
          </button>
        </div>

        <div className="post-text">
          <Markdown>{current.content}</Markdown>
        </div>

      </div>

    </div>
  );
}

export default Post;
