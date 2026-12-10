import { Link } from "react-router-dom";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Image from "../components/Image";
import Logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-8 bg-main border-t border-[#1E293B] font-Inter">
      <Container>
        <Flex className="flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <Link to="/" aria-label="Salman Farsi Home">
            <Image imgSrc={Logo} imgAlt="Salman logo" className="h-6 w-auto" />
          </Link>

          <p className="text-[#94A3B8] text-[13px]">
            © 2026 Md. Salman Farsi. Built with React &amp; Tailwind CSS.
          </p>

          <ul className="flex items-center gap-6 text-[#94A3B8] text-[13px]">
            <li>
              <a
                href="https://github.com/salmansync"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/salmansync/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@sunixzo"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
            </li>
          </ul>
        </Flex>
      </Container>
    </footer>
  );
};

export default Footer;
