/**
 * A simple component that simply renders a NavBar component and the route
 * components. You can think of this as our main layout!
 *
 * @author: Javier A. Rodillas
 */

import React from 'react';
import {
  BrowserRouter, Routes, Route,
} from 'react-router';
import { ToastContainer } from 'react-toastify';
import NavBar from './NavBar';
import Posts from './Posts';
import NewPost from './NewPost';
import Post from './Post';
import EditPost from './EditPost';

function App(props) {
  return (
    <BrowserRouter>
      <div id="main-page">

        <NavBar />

        <ToastContainer
          position="bottom-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />

        <Routes>
          {/* In NAV */}
          <Route path="/" element={<Posts />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/new" element={<NewPost />} />

          {/* Via interacting with posts */}
          <Route path="/posts/:postID" element={<Post />} />
          <Route path="/posts/:postID/edit" element={<EditPost />} />

          {/* Catch unexpected URLs */}
          <Route path="*" element={<div>post not found </div>} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
