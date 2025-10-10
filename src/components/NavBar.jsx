import CartWidget from "./CartWidget";
import React, { useState, useEffect } from "react";
import logo from '../assets/logo.png'
import './Navbar.css'

export default function NavBar(){
    const [categories, setCategories] = useState([]);

    useEffect(() => {
      fetch('https://fakestoreapiserver.reactbd.org/api/categories')
        .then(response => response.json())
        .then(response => setCategories(response.data));
    }, []);

    const ListaCategorias = categories.map(categorie =>
      <li><a class="dropdown-item" href="#">{categorie.name}</a></li>
    );

    return (
      <nav class="navbar fixed-top navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">

          <img class="navbar-logo" src={logo}  alt="logo" />
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
          <ul class="navbar-nav">

              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">Inicio</a>
              </li>

              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">Categorias</a>
              </li>

              <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Categorias
              </a>
              <ul class="dropdown-menu">
                  {ListaCategorias}
              </ul>
              </li>
          </ul>
          </div>
        </div>
      </nav>
    );
}
