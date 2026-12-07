import Card from "@/components/common/Card";
import { GETTREELISTINGSAMPLE } from "@/constants";
import Image from "next/image";
import Prunning from "@/assets/prunnig.jpg";

export default function GetTree() {
  return (
    <section
      style={{
        backgroundImage: "url('monstera-bg.png')",
        backgroundSize: "20%",
        backgroundPosition: "left 0 top 170px",
      }}
      className="bg-green-200 bg-no-repeat px-4 py-8 sm:px-8 lg:px-16"
    >
      <div className="flex flex-col items-center justify-center text-center space-y-2 py-5 max-w-xl mx-auto hidden-up">
        <div className="text-xl text-green-700">What We Do</div>
        <h1 className="section-title-1 text-4xl sm:text-5xl lg:text-6xl">
          What You Can Do <br />
          With <span className="text-green-600">Get Tree</span>
        </h1>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 py-8 sm:gap-8 md:grid-cols-2">
        {GETTREELISTINGSAMPLE.map((item, index) => (
          <Card
            key={index}
            className={`relative flex min-h-48 flex-col overflow-hidden rounded-xl border border-black/30 bg-white p-4 shadow-md sm:min-h-50 ${index === 0 || index === 2 ? "hidden-left" : "hidden-right"}`}
          >
            {index === 1 && (
              <Image
                src={Prunning}
                alt="Prunning Plants"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
                priority={index === 1}
              />
            )}
            <div className="flex justify-center">
              <div
                className={`relative z-10 rounded-lg p-2 ${index === 1 ? "min-h-40 border border-white/10 bg-white/15 text-white backdrop-blur-md" : "bg-white text-black"}`}
              >
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-sm opacity-80">{item.desc}</p>
                <button className="font-semibold">Read More</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
