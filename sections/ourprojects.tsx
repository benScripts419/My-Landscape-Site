"use client";
import Image from "next/image";
import Button from "@/components/common/Button";
import Project5 from "@/assets/project-5.jpg";
import Project1 from "@/assets/project-1.jpg";
import Project2 from "@/assets/project-2.jpg";
import Project3 from "@/assets/project-3.jpg";
import Project4 from "@/assets/project-4.jpg";
import Project6 from "@/assets/project-6.jpg";
import Project7 from "@/assets/project-7.jpg";
import Project8 from "@/assets/project-8.jpg";
import { useEffect } from "react";

export default function OurProjects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");

            if (entry.target.classList.contains("hidden-fade")) {
              entry.target.classList.add("show-fade");
            }
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      {
        threshold: 0.2,
      },
    );

    const hiddenElements = document.querySelectorAll(
      ".hidden-left, .hidden-right, .hidden-up, .hidden-fade",
    );

    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      style={{
        backgroundImage: "url('rubber-plant.png')",
        backgroundSize: "300px",
        backgroundPosition: "top 55rem left 75rem",
      }}
      className="bg-black bg-no-repeat bg-right"
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 pt-8 sm:px-8 xl:flex-row xl:items-center xl:gap-4 xl:px-6 xl:pt-0">
        <div className="hidden-left flex w-full flex-col xl:w-1/2">
          <div className="text-xl text-green-700 mt-6">Our Projects</div>
          <h1 className="mb-4 max-w-md text-3xl text-white sm:text-4xl xl:text-4xl">
            We have Successful{" "}
            <span className="text-green-600">15+More Projects</span>
          </h1>
          <div className="grid aspect-[1.35] w-full max-w-2xl grid-cols-3 grid-rows-3 gap-2 sm:gap-4 xl:aspect-15/11 xl:max-w-150 xl:gap-4">
            {/* A */}
            <div className="relative col-start-1 row-start-1 rounded-lg">
              <Image
                src={Project4}
                alt="project-4"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg"
              />
            </div>

            {/* B */}
            <div className="relative col-start-2 row-start-1 rounded-lg overflow-hidden">
              <Image
                src={Project2}
                alt="project-2"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* C (Tall right image) */}
            <div className="relative col-start-3 row-start-1 row-span-2 rounded-lg overflow-hidden">
              <Image
                src={Project6}
                alt="project-6"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* D (Large main image) */}
            <div className="relative col-start-1 col-span-2 row-start-2 row-span-2 rounded-lg overflow-hidden">
              <Image
                src={Project1}
                alt="project-1"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* E (Bottom-right small image) */}
            <div className="relative col-start-3 row-start-3 rounded-lg overflow-hidden">
              <Image
                src={Project3}
                alt="project-3"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-md justify-center xl:w-1/2 xl:max-w-none xl:justify-start">
          <Image
            src={Project5}
            alt="project-1"
            width={700}
            height={900}
            className="h-auto w-full rounded-lg object-cover xl:max-h-144 xl:w-auto xl:max-w-full xl:object-contain"
          />
        </div>
      </div>
      <div className="flex items-center justify-center py-10">
        <Button size="large" shape="rounded-full">
          EXPLORE MORE
        </Button>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 overflow-hidden px-4 sm:px-8 xl:flex-row xl:px-0">
        <Image
          src={Project8}
          alt="project-8"
          className="hidden-left aspect-square w-full max-w-xl rounded-lg object-cover xl:size-120 xl:max-w-none"
        />
        <div className="hidden-right mx-auto max-w-md space-y-4">
          <div className="text-xl text-green-700">Why Choose Us</div>
          <h1 className="text-3xl text-white sm:text-4xl">
            People Choose Us For{" "}
            <span className="text-green-600">Our Great Offers</span>
          </h1>
          <p className="opacity-80 text-white">
            Our bundle of gardening services include paving, turning artificial
            grass, decking, fencing, gravelling, planting, sheds and storage
            solutions and more. We are devoted to provide the best garden.
          </p>
          <Button size="large" shape="rounded-full">
            GET A QUOTE
          </Button>
        </div>
      </div>

      <div className="hidden-left mx-auto flex max-w-5xl flex-col py-12 xl:mx-0 xl:flex-row xl:py-20">
        <div className="bg-green-700 px-6 py-10 sm:px-8 md:px-12 xl:px-30">
          <div className="max-w-xl mx-auto space-y-4">
            <div className="text-white text-xl">Our Commitment</div>
            <h1 className="text-4xl text-white max-w-md">
              The Most Reliable Professional Company for Gardening
            </h1>
            <p className="text-sm text-white">
              We are committed to delivering sustainable, well-crafted
              landscapes through expert planning, responsible practices, and
              dependable service. Every project is handled with care from the
              first consultation to long-term maintenance ensuring healthy
              outdoor spaces that last.
            </p>
            <div className="flex flex-col gap-6 xl:flex-row xl:justify-between">
              <div className="flex flex-col gap-4 xl:w-1/2">
                <div className="flex flex-row gap-4 items-start xl:items-center">
                  <div className="flex items-center justify-center bg-white opacity-40 w-15 h-15 rounded-full text-2xl">
                    01
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-md text-white">Consultation</h3>
                    <p className="text-sm text-white opacity-80">
                      Advise our Customers
                    </p>
                  </div>
                </div>
                <ul className="flex flex-col text-white text-md py-5 gap-2">
                  <li>✓ No Chemicals</li>
                  <li>✓ No water waste</li>
                  <li>✓ Free Estimate</li>
                </ul>
              </div>

              <div className="flex flex-col gap-4 xl:w-1/2">
                <div className="flex flex-row gap-4 items-start xl:items-center">
                  <div className="flex items-center justify-center bg-white opacity-40 w-15 h-15 rounded-full text-2xl">
                    02
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-md text-white">Consultation</h3>
                    <p className="text-sm text-white opacity-80">
                      Advise our Customers
                    </p>
                  </div>
                </div>
                <ul className="flex flex-col text-white text-md opacity-90 py-5 gap-2">
                  <li>✓ No Insects</li>
                  <li>✓ No Waste</li>
                  <li>✓ UPfront Pricing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <Image
          src={Project7}
          width={200}
          height={300}
          alt="project-7"
          style={{ height: "auto" }}
          className="w-full object-cover xl:w-1/2"
        />
      </div>

      <div className="mx-4 max-w-7xl rounded-xl bg-white/50 backdrop-blur-md sm:mx-8 xl:mx-auto">
        <div className="mt-8 p-4 sm:p-8 xl:-mt-30 xl:p-10">
          <div className="flex flex-col items-start justify-between gap-5 text-white lg:flex-row lg:items-center">
            <h2 className="text-xl font-semibold sm:text-2xl">
              Get Notified About The Event!
              <br /> <span className="text-green-800">Subscribe Today</span>
            </h2>
            <div className="relative flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <input
                name="email"
                type="email"
                placeholder="you@gmail.com"
                className="w-full rounded-full bg-green-800 px-4 py-2 opacity-70 backdrop-blur-sm focus:outline-none"
              />
              <button className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-green-800 px-5 py-2 text-white hover:bg-green-900 xl:absolute xl:right-0.5 xl:top-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                  <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                </svg>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
