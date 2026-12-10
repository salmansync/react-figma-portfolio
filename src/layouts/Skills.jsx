import { FaReact, FaNodeJs, FaDatabase, FaTools } from "react-icons/fa";
import Container from "../components/Container";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <FaReact className="text-Green text-[18px]" />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "HTML5 / CSS3"],
    },
    {
      title: "Backend",
      icon: <FaNodeJs className="text-Green text-[18px]" />,
      skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Socket.io", "JWT Auth"],
    },
    {
      title: "Database",
      icon: <FaDatabase className="text-Green text-[18px]" />,
      skills: ["MongoDB", "Mongoose", "Redis", "PostgreSQL", "Firebase"],
    },
    {
      title: "DevOps & Tools",
      icon: <FaTools className="text-Green text-[18px]" />,
      skills: ["Git & GitHub", "Docker", "AWS", "Vercel", "Linux", "CI/CD"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]"
    >
      <Container>
        <div className="pb-10 lg:pb-12">
          <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
            // TECH STACK
          </h5>
          <h2 className="text-white font-Space font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em] pb-3">
            Tools I use to ship
          </h2>
          <p className="text-[#94A3B8] text-[15px] sm:text-[16px]">
            A focused, battle-tested stack for building fast and maintainable web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-[#0F172A]/60 border border-[#1E293B] rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 pb-5">
                <div className="w-9 h-9 rounded-lg bg-Green/10 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-white font-Space font-semibold text-[19px] sm:text-[20px]">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1E293B]/70 border border-[#334155]/60 text-[#CBD5E1] text-[13px]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-Green shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
