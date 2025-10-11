import CartWidget from "./CartWidget";
import React from "react";
import logo from '@assets/logo.png'
import '@styles/Navbar.css'

import { Link } from "react-router-dom";

export default function NavBar({categories}){
    return (
      <nav className="navbar fixed-top navbar-expand-lg bg-body-tertiary m-auto ">
        <div className="container-fluid">

          <img className="navbar-logo" src={logo}  alt="logo" />
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">

              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Inicio</Link>
              </li>

              <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Categorias
              </a>
              <ul className="dropdown-menu">
                  {
                    categories.map( category => 
                    <li className="nav-item" key={category.id}>
                      <Link className="nav-link" to={'/categories/' + category.slug}>{category.nombre}</Link>
                    </li>
                     )
                  }
              </ul>
              </li>
          </ul>
          </div>
        </div>
      </nav>

      
    );
}
