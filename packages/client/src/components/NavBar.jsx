/**
 * A simple component that renders a nav
 *
 * @author: Javier A. Rodillas
 */

import React from 'react';
import { NavLink } from 'react-router';

function NavBar(props) {
  return (
    <nav>
      <ul>
        {/* Default */}
        <li><NavLink to="/">Home</NavLink></li>

        {/* New Post */}
        <li><NavLink to="/posts/new">New Post</NavLink></li>
      </ul>
    </nav>
  );
}

export default NavBar;
