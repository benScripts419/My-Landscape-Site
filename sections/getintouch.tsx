"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import ImgBg from "@/assets/palm-bg.png";

const serviceOptions = [
  "Landscaping",
  "Prunning Plants",
  "Irrigation & Drainage",
  "Garden Maintenance",
];

export default function GetInTouch() {
  const [selectedService, setSelectedService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!selectedService) {
      setSubmissionMessage({
        type: "error",
        text: "Please choose a service.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionMessage(null);

    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          service: selectedService,
          message: formData.get("message"),
          updates: formData.get("updates") === "yes",
          website: formData.get("website"),
        }),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not send your message.");
      }

      form.reset();
      setSelectedService("");
      setSubmissionMessage({
        type: "success",
        text: "Thanks! Your message has been sent.",
      });
    } catch (error) {
      setSubmissionMessage({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Could not send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-green-200 px-4 py-14 sm:px-6 sm:py-16 md:px-12 lg:px-20 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-center bg-no-repeat lg:hidden"
        style={{
          backgroundImage: `url("${ImgBg.src}")`,
          backgroundSize: "min(88vw, 28rem)",
          backgroundPosition: "center 14rem",
        }}
      />
      <div className="relative z-10 flex flex-col gap-8 bg-no-repeat lg:flex-row lg:justify-between">
        <Image
          src={ImgBg}
          width={373}
          height={668}
          alt=""
          className="pointer-events-none absolute left-8 top-32 z-5 hidden h-auto w-48 lg:block"
          priority
        />
        <div className="absolute bottom-4 -left-4 z-0 translate-y-6 w-72 h-16 bg-[radial-gradient(ellipse_at_center,#010_5%,#c3f4ea_40%,#c3f4ea_50%,transparent_80%)] opacity-50 hidden-right hidden lg:block"></div>
        <div className="hidden-left hidden-up z-10 space-y-4 lg:w-2/5">
          <div className="text-green-900 text-xl font-semibold z-20">
            Get In Touch
          </div>
          <h1 className="max-w-xl text-3xl font-bold sm:text-4xl">
            <span className="text-transparent bg-clip-text bg-linear-to-b from-green-600 via-green-800 to-green-950">
              Need a Gardener For Your Home? Please Contact Us
            </span>
          </h1>
        </div>
        <div className="relative z-20 w-full hidden-right lg:w-3/5">
          <div className="relative z-10 mb-6 lg:absolute lg:-left-70 lg:top-60">
            <div className="flex h-auto w-full max-w-md flex-col justify-center gap-4 rounded-lg bg-green-700 p-6 text-white">
              <div className="flex flex-row gap-4 items-center">
                <div className="bg-white/10 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6"
                  >
                    <path
                      fillRule="evenodd"
                      d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <div className="">
                  <h3 className="font-semibold">Our Address</h3>
                  <p className="opacity-95 text-sm">
                    Dr. Busia Rd, Accra Central
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-4 items-center">
                <div className="bg-white/10 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>{" "}
                <div>
                  <h3 className="font-semibold">Our Phone</h3>
                  <p className="opacity-95 text-sm">(+233) 243-571-180</p>
                </div>
              </div>
              <div className="flex flex-row gap-4 items-center">
                <div className="bg-white/10 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6"
                  >
                    <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                    <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-semibold">Our Email</h3>
                  <p className="opacity-95 text-sm">
                    urbanlandscapes@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>{" "}
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl space-y-2 rounded-2xl border border-white/50 bg-white/5 px-4 py-6 shadow-xl backdrop-blur-xl sm:px-8 sm:py-10 lg:px-20"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                autoComplete="name"
                required
                className="w-full rounded-lg border border-white/70 bg-white/70 px-4 py-2 backdrop-blur-sm"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Your Phone"
                autoComplete="tel"
                className="w-full rounded-lg border border-white/70 bg-white/70 px-4 py-2 backdrop-blur-sm"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-white/70 bg-white/70 px-4 py-2 backdrop-blur-sm"
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="space-y-1">
                <span className="text-sm font-medium text-gray-700">
                  Select a service
                </span>
                <input type="hidden" name="service" value={selectedService} />
                <details className="group relative">
                  <summary className="flex w-full cursor-pointer list-none items-center justify-between rounded-lg border border-white/70 bg-white/70 px-4 py-2 text-left text-gray-700 backdrop-blur-sm marker:hidden">
                    <span>{selectedService || "Choose a service"}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                      className="size-5 transition-transform group-open:rotate-180"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m6 9 6 6 6-6"
                      />
                    </svg>
                  </summary>
                  <ul className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-white/60 bg-white/95 py-1 text-gray-800 shadow-xl backdrop-blur-xl">
                    {serviceOptions.map((service) => (
                      <li key={service}>
                        <button
                          type="button"
                          aria-pressed={selectedService === service}
                          onClick={(event) => {
                            setSelectedService(service);
                            const menu = event.currentTarget.closest("details");
                            if (menu) menu.open = false;
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-green-100 focus-visible:bg-green-100 focus-visible:outline-none"
                        >
                          {service}
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
            <textarea
              name="message"
              rows={6}
              placeholder="Your Message"
              required
              className="mt-4 w-full rounded-lg border border-white/70 bg-white/70 px-4 py-2 backdrop-blur-sm"
            ></textarea>
            <label className="flex gap-4">
              <input type="checkbox" name="updates" value="yes" />
              Click & Submit to receive updates & offers
            </label>
            {submissionMessage && (
              <p
                role={submissionMessage.type === "error" ? "alert" : "status"}
                className={
                  submissionMessage.type === "error"
                    ? "text-sm text-red-700"
                    : "text-sm text-green-900"
                }
              >
                {submissionMessage.text}
              </p>
            )}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer rounded-full bg-green-600 px-8 py-1 text-white transition duration-300 hover:scale-90 hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "SENDING..." : "SUBMIT"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
