import Container from "../components/Container";
import Flex from "../components/Flex";

const Experience = () => {
  const experiences = [
    {
      period: "2024 — PRESENT",
      role: "Senior MERN Stack Developer",
      company: "TechNova Solutions",
      description:
        "Architected and delivered high-traffic SaaS products using React, Node.js, and MongoDB. Reduced API response times by 45% through Redis caching and query optimization.",
    },
    {
      period: "2022 — 2024",
      role: "Full-Stack Developer",
      company: "DigitalWave Studio",
      description:
        "Built custom web applications, REST/GraphQL APIs, and payment integrations for international clients across fintech and e-commerce verticals.",
    },
    {
      period: "2021 — 2022",
      role: "Frontend Developer (Freelance)",
      company: "Remote / Upwork",
      description:
        "Converted Figma designs into responsive, pixel-perfect React and Tailwind CSS interfaces with clean component architecture.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]"
    >
      <Container>
        <div className="pb-10 lg:pb-12">
          <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
            // EXPERIENCE
          </h5>
          <h2 className="text-white font-Space font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em]">
            Where I&apos;ve worked
          </h2>
        </div>

        <div className="divide-y divide-[#1E293B] border-t border-b border-[#1E293B]">
          {experiences.map((item, index) => (
            <Flex
              key={index}
              className="py-7 lg:py-8 flex-col md:flex-row items-start justify-between gap-3 md:gap-10"
            >
              <div className="w-full md:w-[240px] shrink-0">
                <span className="text-Green text-[13px] font-medium tracking-wider">
                  {item.period}
                </span>
              </div>

              <div className="w-full">
                <h3 className="text-white font-Space font-semibold text-[19px] sm:text-[21px] pb-1">
                  {item.role}
                </h3>
                <p className="text-Green/90 text-[14px] font-medium pb-3">
                  {item.company}
                </p>
                <p className="text-[#94A3B8] text-[14px] sm:text-[15px] leading-[165%] max-w-3xl">
                  {item.description}
                </p>
              </div>
            </Flex>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
