import { GoDotFill } from "react-icons/go";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import HeroCodeSvg from "../components/HeroCodeSvg";

const Banner = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24 bg-main font-Inter">
      {/* Subtle Ambient Green Glow */}
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] rounded-full bg-Green/10 blur-[130px]" />

      <Container>
        <Flex className="flex-col lg:flex-row items-center justify-between gap-12">
          <div className="relative z-10 w-full lg:w-[54%]">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 sm:mb-7 rounded-full bg-[#0F172A]/90 border border-[#1E293B]">
              <GoDotFill className="text-Green text-[12px] shrink-0 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              <span className="text-Green text-[12px] sm:text-[13px] font-medium">
                Available for freelance &amp; full-time roles
              </span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-white font-Space font-bold text-[38px] sm:text-[52px] lg:text-[64px] leading-[108%] tracking-[-0.03em] w-full max-w-[540px] pb-6 sm:pb-7">
              Hi, I&apos;m Salman. <br />I build full-stack{" "}
              <span className="text-Green">MERN</span>{" "}
              <span className="underline decoration-white decoration-[3px] underline-offset-[8px] sm:underline-offset-[10px]">
                web apps.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#94A3B8] text-[15px] sm:text-[17px] lg:text-[18px] leading-[165%] w-full max-w-[590px] pb-8">
              Full-Stack Developer crafting fast, scalable and beautiful products
              with MongoDB, Express.js, React &amp; Node.js — from pixel-perfect UI
              to secure REST/GraphQL APIs and cloud deployment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pb-8 sm:pb-9">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-Green hover:bg-Green/90 text-[#05110A] font-semibold text-[14px] sm:text-[15px] px-6 py-3.5 rounded-[10px] transition-colors cursor-pointer"
              >
                <span>View My Work</span>
                <FiArrowRight className="text-[17px]" />
              </a>
              <a href="#contact">
                <Button btnName="Let's Talk" />
              </a>
            </div>

            {/* Find me on Social Row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[#94A3B8] text-[13px] mr-1">Find me on</span>
              <a
                href="https://github.com/salmansync"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-Green/50 text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors"
              >
                <FaGithub className="text-[17px]" />
              </a>
              <a
                href="https://www.linkedin.com/in/salmansync/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-Green/50 text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors"
              >
                <FaLinkedinIn className="text-[16px]" />
              </a>
              <a
                href="https://www.youtube.com/@sunixzo"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-Green/50 text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors"
              >
                <FaYoutube className="text-[17px]" />
              </a>
              <a
                href="mailto:salmansync.now@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-Green/50 text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors"
              >
                <FiMail className="text-[16px]" />
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative z-10 w-full lg:w-[46%] flex justify-center lg:justify-end">
            <HeroCodeSvg />
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default Banner;
