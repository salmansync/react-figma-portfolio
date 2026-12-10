import { useEffect, useRef, useState } from "react";
import Container from "../components/Container";

const CounterItem = ({ target, label, duration = 1500, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    let animationFrameId;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [start, target, duration]);

  return (
    <div className="w-full bg-[#0F172A]/60 border border-[#1E293B] rounded-2xl p-6 sm:p-7">
      <h3 className="text-white font-Space font-bold text-[34px] sm:text-[40px] leading-[120%] pb-1.5">
        {count}
        <span className="text-Green">+</span>
      </h3>
      <p className="text-[#94A3B8] text-[14px]">{label}</p>
    </div>
  );
};

const Stats = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const statsData = [
    { target: 3, label: "Years of experience", duration: 1100 },
    { target: 40, label: "Projects delivered", duration: 1600 },
    { target: 25, label: "Happy clients", duration: 1500 },
    { target: 15, label: "Technologies mastered", duration: 1400 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="pb-16 lg:pb-24 bg-main font-Inter">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statsData.map((item, index) => (
            <CounterItem
              key={index}
              target={item.target}
              label={item.label}
              duration={item.duration}
              start={isVisible}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Stats;
