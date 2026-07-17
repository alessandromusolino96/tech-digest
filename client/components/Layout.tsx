import { NavLink, Outlet } from "react-router";
import { useTheme } from "../context/ThemeContext";

export function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="site-header">
        <div className="container">
          <NavLink to="/" className="logo" end>
            Tech Digest
          </NavLink>
          <nav aria-label="Navigazione principale">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/feed">Feed</NavLink>
            <NavLink to="/preferences">Preferenze</NavLink>
          </nav>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Cambia tema">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <Outlet />

      <footer className="site-footer">
        <div className="container">
          <p>Tech Digest</p>
        </div>
      </footer>
    </>
  );
}
