import { Link, useLocation } from "react-router-dom";
import Container from "./Container";

const Navbar = () => {
  const location = useLocation();

  const linkStyle = (path) =>
    `relative pb-1 transition ${
      location.pathname === path
        ? "text-(--color-primary) font-medium"
        : "text-gray-500 hover:text-(--color-primary)"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-(--color-border)">
      <Container>
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link
            to="/"
            className="text-lg font-semibold text-(--color-primary)"
          >
            Purohit Infotech
          </Link>

          {/* Nav */}
          <div className="flex items-center gap-8 text-sm">

            <Link to="/" className={linkStyle("/")}>
              Home
            </Link>

            <Link to="/questions" className={linkStyle("/questions")}>
              Questions
            </Link>

          </div>

        </div>
      </Container>
    </nav>
  );
};

export default Navbar;