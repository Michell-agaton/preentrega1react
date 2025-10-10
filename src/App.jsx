import { useState } from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import Home from './pages/Home';

import NavBar from './components/NavBar'
// import ItemListContainer from './components/ItemListContainer'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  // { path: '/categories/:category-url', element: <Categories /> },
  // { path: '/', element: <Categories /> },
]);


function App() {
  return (
    <>
    <NavBar />

    <RouterProvider router={router} />
    </>
  );
}

export default App