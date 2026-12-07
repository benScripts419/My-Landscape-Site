import Image from "next/image";
import Button from "@/components/common/Button";
import About1 from "@/assets/about-1.jpg";
import About2 from "@/assets/about-2.jpg";
import About3 from "@/assets/about-3.jpg";
import About4 from "@/assets/about-4.jpg";
import About5 from "@/assets/about-5.jpg";
import About6 from "@/assets/about-6.jpg";
import About7 from "@/assets/about-7.jpg";
import About8 from "@/assets/about-8.jpg";

export default function About() {
  return (
    <section
      style={{
        backgroundImage: "url('contour-bg (2).png')",
        backgroundSize: "500px",
      }}
      className="bg-[#011010] bg-no-repeat relative px-4 sm:px-16 xl:px-24"
    >
      <div className="mx-auto flex max-w-8xl flex-col items-start justify-between gap-8 px-4 py-8 sm:px-8 lg:flex-row lg:gap-6 lg:px-10">
        <div className="w-full max-w-sm text-white">
          <div className="font-bold text-xl">01</div>
          <h2 className="font-semibold">Guarantee Service</h2>
          <p className="text-sm opacity-80">
            We stand behind every landscape we design and build. From concept to
            completion, our process is structured, transparent, and
            quality-controlled.
          </p>
        </div>

        <div className="hidden md:block w-2 h-40 bg-white/6"></div>

        <div className="w-full max-w-sm text-white">
          <div className="font-bold text-xl">02</div>
          <h2 className="font-semibold">Quality Material</h2>
          <p className="text-sm opacity-80">
            Our landscapes are crafted using carefully selected, high-quality
            materials, natural stone, durable hardscape elements, and healthy
            plant species suited to the environment. This ensures beauty,
            sustainability, and performance over time.
          </p>
        </div>

        <div className="hidden md:block w-2 h-40 bg-white/6"></div>

        <div className="w-full max-w-sm text-white">
          <div className="font-bold text-xl">03</div>
          <h2 className="font-semibold">No Hidden Cost</h2>
          <p className="text-sm opacity-80">
            We believe great design starts with trust. Our pricing is clear and
            upfront, with detailed project scopes and transparent budgets so you
            know exactly what to expect, with no surprises along the way.
          </p>
        </div>

        <div className="hidden md:block w-2 h-40 bg-white/6"></div>

        <div className="w-full max-w-sm text-white">
          <div className="font-bold text-xl">04</div>
          <h2 className="font-semibold">Dedicated Team</h2>
          <p className="text-sm opacity-80">
            Our team of landscape architects, designers, and contractors work
            collaboratively to bring your vision to life. With technical
            expertise and creative precision, we remain fully engaged throughout
            every phase of the project.
          </p>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-8xl flex-col items-center gap-8 px-4 py-8 sm:px-8 xl:flex-row xl:items-start">
        <div className="relative mx-auto grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          <Image
            src={About1}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-1 xl:row-start-1"
          />
          <Image
            src={About2}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-2 xl:row-start-1"
          />
          <Image
            src={About3}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-3 xl:row-start-1"
          />
          <Image
            src={About4}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-1 xl:row-start-2"
          />
          <Image
            src={About5}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-2 xl:row-start-2"
          />
          <Image
            src={About6}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-3 xl:row-start-2"
          />
          <Image
            src={About7}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-1 xl:row-start-3"
          />
          <Image
            src={About8}
            width={600}
            height={600}
            alt="about-image"
            className="aspect-3/2 h-full w-full rounded-xl object-cover xl:col-start-2 xl:row-start-3"
          />
          <div className="flex aspect-3/2 flex-col items-center justify-center rounded-xl bg-green-700/90 p-3 text-center text-white xl:col-start-3 xl:row-start-3">
            <h2 className="text-4xl font-bold sm:text-5xl">5+</h2>
            <p className="text-sm opacity-90">Years Of Experience</p>
          </div>
        </div>
        <div
          style={{
            backgroundImage: "url('potted-monstera.png')",
            backgroundSize: "200px",
            backgroundPosition: "top 20rem left 15rem",
          }}
          className="hidden-right w-full max-w-xl bg-no-repeat py-4 text-white xl:py-10"
        >
          <div className="text-xl text-green-700">About Us</div>
          <h1 className="text-3xl text-white sm:text-4xl">
            Neighborhood Trees, Shrub &amp; Lawn{" "}
            <strong className="text-green-600">Care Professional</strong>
          </h1>
          <p className="mt-6 opacity-80">
            Our employees are the backbone of UrbanScape Studio. We have an
            ongoing employee training program that includes a regular schedule
            of seminars and information updates on turf safety procedures.
          </p>
          <p className="mt-6 opacity-80 mb-4">
            Great explorer of the truth, the master-builder of human happiness.
            No one rejects, dislikes, or avoids pleasure itself, because it is
            pleasure.
          </p>
          <Button size="large" shape="rounded-full">
            GET A QUOTE
          </Button>
          <div className="flex items-center justify-center py-10"></div>
        </div>
      </div>
    </section>
  );
}
