import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import App from './App';
import Fun from './Fun';
import Project from './Components/Project';

// Review write routes are removed until writes run on a server.
// Sanity Studio handles its own login, so no password is checked here.
const router = createBrowserRouter([
  { path: '/', element: <><App /><Fun /></> },
  { path: '/projects', element: <Project /> },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
