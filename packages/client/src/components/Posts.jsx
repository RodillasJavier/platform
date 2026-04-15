/**
 * The default page: displays a list of posts. Listing utilizes each posts
 * coverUrl, title, and tags.
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router';
import useStore from '../store';

function Posts(props) {
  const fetchPosts = useStore(({ postSlice }) => postSlice.fetchAllPosts);
  const allPosts = useStore(({ postSlice }) => postSlice.all);

  useEffect(() => {
    fetchPosts();
  }, []);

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

  return (
    <div className="posts-container">

      {/* Rendering each post in 'posts' */}
      {allPosts?.map((post) => {
        return (
          <Link to={`/posts/${post.id}`} className="post-card" key={post.id}>

            <img src={post.coverUrl} alt={post.title} />

            <h2 className="post-card-title">{post.title}</h2>

            {/* Rendering in each tag for the post */}
            <div className="tags-container">
              {renderTags(post.tags)}
            </div>

          </Link>
        );
      })}
    </div>
  );
}

export default Posts;
