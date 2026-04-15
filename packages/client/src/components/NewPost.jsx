/**
 * This is a component to create a new blog post.
 *
 * @author: Javier A. Rodillas
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import useStore from '../store';
import uploadImage from '../store/s3';

function NewPost(props) {
  const createPost = useStore(({ postSlice }) => postSlice.createPost);
  const navigate = useNavigate();

  //  Our local state
  const [post, setPost] = useState({
    title: '',
    content: '',
    tags: '',
    coverUrl: '',
  });

  const [img, setImg] = useState({
    preview: '',
    file: null,
  });

  //  Function to be executed on submission of a new post
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Take coverUrl from post
      const { coverUrl: initialCoverUrl } = post;

      // If there's a file to upload, handle it first
      let coverUrl = initialCoverUrl;
      if (img?.file) {
        coverUrl = await uploadImage(img.file);
      }

      const response = await createPost({
        title: post.title,
        content: post.content,
        coverUrl,
        tags: post.tags,
      });

      if (response?.id) {
        toast.success('Post created successfully! Automatically navigating away...', {
          onClose: () => navigate(`/posts/${response.id}`),
          autoClose: 2000,
        });
      } else {
        toast.error('Failed to create post - no ID returned');
      }
    } catch (error) {
      toast.error(error.message || 'Error creating post');
    }
  };

  //  Updating only whichever field was changed
  const onFieldChange = (e) => {
    setPost((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //  Function to upload an image
  function onImageUpload(event) {
    const file = event.target.files[0];

    // Get url of the file and set it to the src of preview
    if (file) {
      setImg({ preview: window.URL.createObjectURL(file), file });
    }
  }

  return (
    <div className="new-post">
      <h1 className="page-title">Create a new post</h1>

      <form className="create-post-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Post Title"
          value={post.title}
          onChange={onFieldChange}
          required
        />

        <textarea
          name="content"
          placeholder="Post Content"
          value={post.content}
          onChange={onFieldChange}
          required
        />

        <input
          type="text"
          name="tags"
          placeholder="Tags (comma-separated)"
          value={post.tags}
          onChange={onFieldChange}
          required
        />

        {/* 'if img.preview exists, then render it (i.e. when we upload an image) */}
        {img.preview && (
        <img
          id="preview"
          alt="preview"
          src={img.preview}
        />
        )}

        <input
          type="file"
          name="coverImage"
          onChange={onImageUpload}
          accept="image/*"
        />
        <input
          type="text"
          name="coverUrl"
          placeholder="Or enter cover image URL directly"
          value={post.coverUrl}
          onChange={onFieldChange}
        />

        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

export default NewPost;
