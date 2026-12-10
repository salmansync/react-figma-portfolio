import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";

const navItems = [
  { label: "Home", sectionId: null },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Contact", sectionId: "contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    if (!sectionId) {
      if (location.pathname !== "/") {
        navigate("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="py-4 sm:py-5 bg-main/95 backdrop-blur-md text-white border-b border-b-second font-Inter sticky top-0 z-50 text-3xl">
      <Container>
        <Flex className="justify-between items-center">
          <Link
            to="/"
            onClick={() => handleNavClick(null)}
            className="shrink-0"
            aria-label="Salman Farsi Home"
          >
            <span className="font-Space font-bold text-xl sm:text-2xl tracking-tight inline-flex items-center leading-none">
              <span className="text-Green">&lt;</span>
              <span className="text-white">salman</span>
              <span className="text-Green ml-1.5">/&gt;</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex gap-x-9 items-center text-[14px] text-[#94A3B8]">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.sectionId ? `/#${item.sectionId}` : "/"}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.sectionId);
                    }}
                    className="hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              btnName="Download CV"
              onClick={() => handleNavClick("contact")}
              className="!py-2.5 !px-5 !text-[14px]"
            />
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-lg bg-third border border-second flex items-center justify-center text-white hover:border-Green transition-colors cursor-pointer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX className="text-[20px]" /> : <FiMenu className="text-[20px]" />}
          </button>
        </Flex>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden mt-4 pt-4 border-t border-second/70 flex flex-col gap-3 pb-2"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : "/"}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionId);
                }}
                className="py-2 px-3 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-third/70 transition-colors text-[15px]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <Button
                btnName="Download CV"
                onClick={() => handleNavClick("contact")}
                className="w-full"
              />
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
};

export default Header;
