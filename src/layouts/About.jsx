import { FaCheckCircle } from "react-icons/fa";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";

const About = () => {
  const highlights = [
    "3+ years building full-stack React & Node.js applications",
    "Strong focus on performance, security & clean architecture",
    "CI/CD, Docker, AWS & modern cloud deployment workflows",
    "Clear communication & agile delivery from day one",
  ];

  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]"
    >
      <Container>
        <Flex className="flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* Left Visual Card */}
          <div className="w-full max-w-[420px] h-[280px] sm:h-[380px] rounded-2xl bg-gradient-to-br from-[#0F2922] via-[#133A2E] to-[#0B1918] border border-Green/20 flex flex-col items-center justify-center shrink-0">
            <h2 className="text-Green font-Space font-bold text-[64px] sm:text-[72px] leading-none tracking-tight">
              SF
            </h2>
            <p className="text-[#94A3B8] text-[14px] mt-3">Md. Salman Farsi</p>
          </div>

          {/* Right Content */}
          <div className="w-full">
            <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
              // ABOUT ME
            </h5>
            <h2 className="text-white font-Space font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em] pb-5">
              Turning ideas into <br className="hidden sm:block" />
              production-ready products
            </h2>
            <p className="text-[#94A3B8] text-[15px] sm:text-[16px] leading-[165%] pb-6">
              I&apos;m a Full-Stack MERN Developer passionate about building clean,
              scalable web applications that solve real business problems. From
              database architecture to responsive interfaces, I handle the entire
              product lifecycle with attention to detail.
            </p>

            <ul className="space-y-3 pb-8">
              {highlights.map((text, index) => (
                <li
                  key={index}
                  className="flex items-start sm:items-center gap-3 text-[#CBD5E1] text-[14px] sm:text-[15px]"
                >
                  <FaCheckCircle className="text-Green text-[16px] shrink-0 mt-0.5 sm:mt-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <a href="#contact">
              <Button btnName="Download Resume" variant="primary" />
            </a>
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default About;
