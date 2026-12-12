import PropTypes from "prop-types";

interface NavItem {
  label: string;
  href: string;
}

interface DashboardHeaderProps {
  title: string;
  tagline: string;
  navItems: NavItem[];
}

function DashboardHeader({ title, tagline, navItems }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="header-top">
        <h1>{title}</h1>
        <p>{tagline}</p>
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
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default DashboardHeader;