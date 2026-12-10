import { FaStar } from "react-icons/fa";
import Container from "../components/Container";

const Testimonials = () => {
  const reviews = [
    {
      quote:
        "Salman delivered our SaaS MVP ahead of schedule. His clean React architecture and attention to UI detail exceeded our expectations.",
      name: "Sarah Johnson",
      role: "Product Lead, FinStack",
      initials: "SJ",
    },
    {
      quote:
        "Working with Salman was effortless. He understood complex backend requirements immediately and built a fast, rock-solid API.",
      name: "David Chen",
      role: "CTO, CloudScale",
      initials: "DC",
    },
    {
      quote:
        "One of the most reliable developers we've hired. Great communication, clean code, and zero missed deadlines.",
      name: "Ayesha Rahman",
      role: "Founder, NexaCommerce",
      initials: "AR",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]">
      <Container>
        <div className="pb-10 lg:pb-12">
          <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
            // TESTIMONIALS
          </h5>
          <h2 className="text-white font-Space font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em]">
            What clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-[#0F172A]/60 border border-[#1E293B] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-Green text-[14px] pb-5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="text-[#CBD5E1] text-[14px] sm:text-[15px] leading-[165%] pb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#1E293B]">
                <div className="w-10 h-10 rounded-full bg-Green/15 text-Green font-Space font-bold text-[14px] flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-white font-medium text-[14px]">
                    {item.name}
                  </h4>
                  <p className="text-[#94A3B8] text-[12px]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
