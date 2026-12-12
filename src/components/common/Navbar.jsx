import { useState } from "react";
import { Container } from "react-bootstrap";
import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faGraduationCap, faXmark } from "@fortawesome/free-solid-svg-icons";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Courses", path: "/courses" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="relative border-b border-slate-200 bg-white">
      <Container>
        <div className="flex items-center justify-between py-3">
          <Link
            to="/"
            className="flex items-center gap-2 no-underline text-brand-navy"
            onClick={closeMenu}
          >
            <FontAwesomeIcon icon={faGraduationCap} aria-hidden="true" />
            <span className="font-heading text-lg font-semibold">LuminaLearn</span>
          </Link>

          <button
            type="button"
            className="md:hidden rounded-md border border-slate-200 bg-white px-3 py-2 text-brand-navy"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} aria-hidden="true" />
          </button>

          <nav
            id="main-navigation"
            className={`${isMenuOpen ? "block" : "hidden"} absolute left-0 right-0 top-16 z-20 border-b border-slate-200 bg-white md:static md:block md:border-0`}
          >
            <ul className="m-0 flex list-none flex-col gap-1 p-4 md:flex-row md:items-center md:gap-6 md:p-0">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `block rounded-md px-2 py-2 no-underline font-body text-sm ${
                        isActive
                          ? "font-semibold text-brand-teal"
                          : "text-slate-600 hover:text-brand-navy"
                      }`
                    }
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
