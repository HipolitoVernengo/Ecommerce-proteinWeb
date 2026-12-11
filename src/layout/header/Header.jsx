import { NavLink, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import "./Header.css";
import userLogo from "../../assets/images/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faRightFromBracket, faUser } from "@fortawesome/free-solid-svg-icons";
import useOrder from "../../context/useOrder";
import useAuth from "../../context/useAuth";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { hash } = useLocation();
    const navigate = useNavigate();
    const closeMenu = () => setIsMenuOpen(false);

    const { count, toggleCart } = useOrder();
    const { user, isAuthenticated, isAdmin, logout } = useAuth();

    function handleLogout() {
        logout();
        closeMenu();
        navigate("/");
    }

    return (
        <header className="header">
            <nav className="navbar" aria-label="Navegación principal">
                <div className="logo">
                    <NavLink to="/" onClick={closeMenu}>
                        <img src={userLogo} alt="Inicio" />
                    </NavLink>
                </div>
                <button
                    className="toggle"
                    type="button"
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isMenuOpen}
                    aria-controls="header-menu"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>
                <div
                    className={`navbar-separar ${isMenuOpen ? " is-open" : ""}`}
                    id="header-menu"
                >
                    <div className="navlinks">
                        <ul className="nav-list">
                            <li className="nav-item">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive && !hash ? "nav-link active" : "nav-link"
                                    }
                                    onClick={closeMenu}
                                >
                                    Inicio
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/#features"
                                    className={({ isActive }) =>
                                        isActive && hash === "#features"
                                            ? "nav-link active"
                                            : "nav-link"
                                    }
                                    onClick={closeMenu}
                                >
                                    Características
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/products" className="nav-link" onClick={closeMenu}>
                                    Productos
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                                    Acerca de
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                                    Contacto
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className="user">
                        {!isAuthenticated ? (
                            <div className="botones">
                                <NavLink
                                    to="/register"
                                    className="register background"
                                    onClick={closeMenu}
                                >
                                    Registrarse
                                </NavLink>
                                <NavLink
                                    to="/login"
                                    className="login outline"
                                    onClick={closeMenu}
                                >
                                    Iniciar Sesión
                                </NavLink>
                            </div>
                        ) : (
                            <div className="user-session">
                                <div className="user-info-pill">
                                    {user?.image ? (
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            className="user-avatar-mini"
                                        />
                                    ) : (
                                        <FontAwesomeIcon icon={faUser} />
                                    )}
                                    <span>{user?.name}</span>
                                </div>
                                <button
                                    type="button"
                                    className="outline logout-btn"
                                    onClick={handleLogout}
                                >
                                    <FontAwesomeIcon icon={faRightFromBracket} /> Logout
                                </button>
                            </div>
                        )}
                        <div className="icons">
                            {isAdmin && (
                                <div className="admin-dropdown">
                                    <button
                                        type="button"
                                        className="nav-link admin-trigger"
                                        style={{ background: "transparent", cursor: "pointer" }}
                                    >
                                        Admin <FontAwesomeIcon icon={faUser} />
                                    </button>
                                    <div className="admin-submenu">
                                        <NavLink to="/admin/products" onClick={closeMenu}>
                                            Admin Productos
                                        </NavLink>
                                        <NavLink to="/admin/users" onClick={closeMenu}>
                                            Admin Usuarios
                                        </NavLink>
                                    </div>
                                </div>
                            )}
                            <button
                                type="button"
                                className="btn cart-btn"
                                onClick={toggleCart}
                                aria-label="Abrir carrito"
                            >
                                <FontAwesomeIcon icon={faCartShopping} />
                                <span className="cart-badge">{count}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
