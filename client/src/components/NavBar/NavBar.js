import React from 'react';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
    return (
        <nav className="navbar">
            <h2 className="logo">Contact<span>Manager</span></h2>
            <div className="nav-links">
                <NavLink to="/" end>Accueil</NavLink>
                <NavLink to="/add">Ajouter Contact</NavLink>
            </div>
        </nav>
    );
};

export default NavBar;
