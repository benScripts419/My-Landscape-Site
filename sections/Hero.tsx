import Button from "@/components/common/Button";

export default function Home() {
  return (
    <section
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center relative"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      <div className="absolute inset-0 bg-linear-to-br from-black/70 via-black/20 to-black/1 z-0" />
      <div className="hidden-up w-full max-w-4xl space-y-3 px-15 pt-16 sm:px-10 lg:px-60">
        <h1
          className="text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Excellence In
          <br /> Landscaping Services
        </h1>
        <p className="text-md max-w-xl text-white">
          We create environmentally responsible landscapes through thoughtful
          design, plant science, and sustainable land-use strategies shaping
          outdoor spaces that thrive naturally over time.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
          <Button size="large" shape="rounded-full">
            GET A QUOTE
          </Button>
          <button className="bg-transparent px-8 py-1 text-center rounded-full border border-gray-400 text-white hover:border-none hover:bg-green-700 hover:text-white hover:cursor-pointer transition duration-300 hover:scale-90">
            <a href="/services">SERVICES</a>
          </button>
        </div>
      </div>

      <div className="hidden-right absolute bottom-4 right-4 inline-block rounded-xl border-b border-gray-500 px-4 py-2 text-sm text-white backdrop-blur-md sm:bottom-6 sm:right-8">
        We Have
        <br /> More Than 5 Years Experience
      </div>
    </section>
  );
}
