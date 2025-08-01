import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
    return (
        <header>
            <nav>
                <ul>
                    <li>
                        <Link to="/" className="navbar-link">Products</Link>
                    </li>
                    <li>
                        <Link to="/customers" className="navbar-link">Customers</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;
