import React from 'react'
import styles from './NavBar.module.css'
import { NavLink } from 'react-router-dom'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

export default function NavBar() {
  return (
    <nav className={`navbar navbar-expand-lg navbar-dark ${styles.customNavbar}`}>
      <div className="container-fluid">
        <NavLink style={{fontSize: '25px', fontWeight:'700'}} className={`navbar-brand m-4 p-2 ${styles.navbarBrand}`} to="/">START FRAMEWORK</NavLink>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse p-3" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink style={{ fontSize:'16px' ,  fontWeight:'700'}} className={`nav-link p-2 m-2 ${styles.navLink}`} to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink style={{ fontSize:'16px' ,  fontWeight:'700'}} className={`nav-link p-2 m-2 ${styles.navLink}`} to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink style={{ fontSize:'16px' ,  fontWeight:'700'}} className={`nav-link p-2 m-2 ${styles.navLink}`} to="/portfolio">Portfolio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink  style={{ fontSize:'16px' ,  fontWeight:'700'}} className={`nav-link p-2 m-2 ${styles.navLink}`} to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}