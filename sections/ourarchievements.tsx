"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  target: number;
  duration?: number;
  suffix?: string;
};

function Counter({ target, duration = 2000, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const [startAnimation, setStartAnimation] = useState(false);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Start when section appears after refresh/scroll
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startAnimation) return;

    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [startAnimation, target, duration]);

  return (
    <div ref={counterRef}>
      <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
        {count}
        {suffix}
      </h1>
    </div>
  );
}

export default function OurAchievements() {
  return (
    <section
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/arch-bg.jpg')" }}
    >
      <div className="hidden-fade mx-auto grid max-w-7xl grid-cols-2 items-center gap-x-4 gap-y-8 px-4 py-10 sm:px-8 md:grid-cols-4 md:justify-between md:gap-8 lg:px-16">
        <div className="text-center shrink-0 min-w-25">
          <Counter target={15} suffix="+" />
          <p className="text-md text-white opacity-80">Projects Completed</p>
        </div>

        <div className="text-center shrink-0 min-w-25">
          <Counter target={5} />
          <p className="text-md text-white opacity-80">Expert Landscapers</p>
        </div>

        <div className="text-center shrink-0 min-w-25">
          <Counter target={1} />
          <p className="text-md text-white opacity-80">Landscaping Awards</p>
        </div>

        <div className="text-center shrink-0 min-w-25">
          <Counter target={5} suffix="+" />
          <p className="text-md text-white opacity-80">Years of Experience</p>
        </div>
      </div>
    </section>
  );
}
