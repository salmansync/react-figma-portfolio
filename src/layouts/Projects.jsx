import { FiArrowUpRight } from "react-icons/fi";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";

const Projects = () => {
  const projectList = [
    {
      title: "CloudCart — E-Commerce Platform",
      description:
        "Full-featured multi-vendor e-commerce platform with Stripe payments, real-time inventory, and admin analytics dashboard.",
      gradient: "from-[#10B981] to-[#059669]",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      url: "https://github.com/salmansync",
    },
    {
      title: "DevConnect — Developer Network",
      description:
        "Social platform for developers to share projects, collaborate on open-source repos, and connect with tech recruiters.",
      gradient: "from-[#38BDF8] to-[#6366F1]",
      tags: ["Next.js", "Express", "PostgreSQL", "Tailwind"],
      url: "https://github.com/salmansync",
    },
    {
      title: "TaskFlow — Project Management SaaS",
      description:
        "Kanban and sprint planning workspace with real-time team updates, role-based access, and automated reporting.",
      gradient: "from-[#A855F7] to-[#EC4899]",
      tags: ["React", "Redux", "Socket.io", "MongoDB"],
      url: "https://github.com/salmansync",
    },
    {
      title: "PulseChat — Real-Time Messaging App",
      description:
        "End-to-end encrypted chat application supporting group channels, file sharing, and instant push notifications.",
      gradient: "from-[#F97316] to-[#EF4444]",
      tags: ["MERN", "WebSockets", "Redis", "AWS"],
      url: "https://github.com/salmansync",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]"
    >
      <Container>
        <Flex className="flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-10 lg:pb-12">
          <div>
            <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
              // PORTFOLIO
            </h5>
            <h2 className="text-white font-Space font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em] pb-3">
              Selected projects
            </h2>
            <p className="text-[#94A3B8] text-[15px] sm:text-[16px]">
              Real-world applications built from scratch with clean code and scalable architecture.
            </p>
          </div>
          <a
            href="https://github.com/salmansync"
            target="_blank"
            rel="noreferrer"
            className="shrink-0"
          >
            <Button btnName="View All on GitHub ↗" />
          </a>
        </Flex>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {projectList.map((project, index) => (
            <article
              key={index}
              className="bg-[#0F172A]/60 border border-[#1E293B] rounded-2xl overflow-hidden group hover:border-Green/40 transition-colors"
            >
              {/* Colored Mockup Header */}
              <div
                className={`h-[195px] sm:h-[220px] bg-gradient-to-r ${project.gradient} px-5 pt-5 sm:px-6 sm:pt-6 pb-0 flex items-end justify-center`}
              >
                <div className="w-full h-[160px] sm:h-[185px] bg-[#0B1120] rounded-t-xl border-t border-x border-white/10 p-4 flex flex-col">
                  <div className="flex items-center gap-1.5 pb-3 border-b border-white/5 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <span className="ml-2 w-20 h-1.5 rounded bg-[#1E293B]" />
                  </div>
                  <div className="flex gap-3 flex-1 min-h-0">
                    <div className="w-12 sm:w-14 shrink-0 space-y-2">
                      <div className="h-2 rounded bg-[#1E293B]" />
                      <div className="h-2 rounded bg-[#1E293B]/80" />
                      <div className="h-2 rounded bg-[#1E293B]/60" />
                      <div className="h-2 rounded bg-[#1E293B]/60" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="w-28 h-2.5 rounded bg-Green/80 mb-3" />
                      <div className="grid grid-cols-3 gap-2.5 flex-1">
                        <div className="rounded bg-[#1E293B]/80" />
                        <div className="rounded bg-[#1E293B]/80" />
                        <div className="rounded bg-[#1E293B]/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-7">
                <Flex className="items-start sm:items-center justify-between gap-3 pb-3">
                  <h3 className="text-white font-Space font-semibold text-[18px] sm:text-[21px] group-hover:text-Green transition-colors">
                    {project.title}
                  </h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1 text-Green text-[13px] font-medium shrink-0 hover:underline"
                  >
                    <span>Live</span>
                    <FiArrowUpRight className="text-[16px]" />
                  </a>
                </Flex>
                <p className="text-[#94A3B8] text-[14px] leading-[165%] pb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-md bg-[#1E293B] text-[#CBD5E1] text-[12px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
