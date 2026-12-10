import { useState } from "react";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-main font-Inter border-t border-[#1E293B]"
    >
      <Container>
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F2922] via-[#102A24] to-[#0B151D] border border-Green/25 p-6 sm:p-10 lg:p-12">
          <Flex className="flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left Side */}
            <div className="w-full lg:w-1/2">
              <h5 className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
                // GET IN TOUCH
              </h5>
              <h2 className="text-white font-Space font-bold text-[28px] sm:text-[36px] lg:text-[42px] leading-[115%] tracking-[-0.02em] pb-4">
                Have a project in mind? <br className="hidden sm:block" />
                Let&apos;s build it together.
              </h2>
              <p className="text-[#94A3B8] text-[15px] sm:text-[16px] leading-[165%] pb-7 sm:pb-8 max-w-md">
                I&apos;m currently open to freelance projects, consulting, and
                full-time engineering roles. Drop a message and I&apos;ll reply
                within 24 hours.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:salmansync.now@gmail.com"
                  className="flex items-center gap-3 text-[#CBD5E1] hover:text-white text-[14px] sm:text-[15px] transition-colors"
                >
                  <HiOutlineMail className="text-Green text-[20px] shrink-0" />
                  <span>salmansync.now@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 text-[#CBD5E1] text-[14px] sm:text-[15px]">
                  <HiOutlineLocationMarker className="text-Green text-[20px] shrink-0" />
                  <span>Dhaka, Bangladesh — Remote Worldwide</span>
                </div>
              </div>
            </div>

            {/* Right Form Box */}
            <div className="w-full lg:w-1/2 bg-[#0B1120] border border-[#1E293B] rounded-2xl p-5 sm:p-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[#94A3B8] text-[12px] pb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-[#1E293B]/60 border border-[#334155] rounded-lg px-3.5 py-2.5 text-white text-[14px] placeholder:text-[#64748B] focus:outline-none focus:border-Green"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[#94A3B8] text-[12px] pb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-[#1E293B]/60 border border-[#334155] rounded-lg px-3.5 py-2.5 text-white text-[14px] placeholder:text-[#64748B] focus:outline-none focus:border-Green"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[#94A3B8] text-[12px] pb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry"
                    className="w-full bg-[#1E293B]/60 border border-[#334155] rounded-lg px-3.5 py-2.5 text-white text-[14px] placeholder:text-[#64748B] focus:outline-none focus:border-Green"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[#94A3B8] text-[12px] pb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#1E293B]/60 border border-[#334155] rounded-lg px-3.5 py-2.5 text-white text-[14px] placeholder:text-[#64748B] focus:outline-none focus:border-Green"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  btnName="Send Message →"
                  className="w-full"
                />

                {submitted && (
                  <p className="text-Green text-[13px] text-center pt-1">
                    Thanks for reaching out! I&apos;ll get back to you within 24 hours.
                  </p>
                )}
              </form>
            </div>
          </Flex>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
