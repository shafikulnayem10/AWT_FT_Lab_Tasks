import PropTypes from "prop-types";
import { FaStar } from "react-icons/fa";

interface NavItem {
  label: string;
  href: string;
}

interface Props {
  title: string;
  tagline: string;
  navItems: NavItem[];
  favoriteCount: number;
}

function DashboardHeader({ title, tagline, navItems, favoriteCount }: Props) {
  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div>
          <h1>{title}</h1>
          <p>{tagline}</p>
        </div>
        <div className="favorite-count">
          <FaStar />
          <span>Favorites: {favoriteCount}</span>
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
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;