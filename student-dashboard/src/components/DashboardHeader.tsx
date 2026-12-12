import { useContext } from "react";
import PropTypes from "prop-types";
import { FaStar, FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import { StudentContext } from "../context/StudentContext";

interface NavItem {
  label: string;
  href: string;
}

interface Props {
  title: string;
  tagline: string;
  navItems: NavItem[];
}

function DashboardHeader({ title, tagline, navItems }: Props) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favoriteIds } = useContext(StudentContext);

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div>
          <h1>{title}</h1>
          <p>{tagline}</p>
        </div>

        <div className="header-actions">
          <div className="favorite-count">
            <FaStar />
            <span>Favorites: {favoriteIds.length}</span>
          </div>

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? <FaMoon /> : <FaSun />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>
        </div>
      </div>

      <nav className="nav-bar">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.array.isRequired,
};

export default DashboardHeader;