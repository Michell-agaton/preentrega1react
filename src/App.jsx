import { useState } from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './App.css';
//importa el arichivo de rutas
import AppRoutes from '@components/Routes';

//importa el archivo de rutas
function App() {
  return (
    <>
      <AppRoutes />
    </>
  );
}

export default App