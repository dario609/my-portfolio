import { Reveal } from "@/components/ui/reveal";
import type { SiteContent } from "@/types/portfolio";

interface ContactSectionProps {
  content: SiteContent;
}

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-[100svh] w-full scroll-mt-24 flex-col items-center justify-center bg-[var(--dialogColor)]"
      style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-purple-500/10" />
      <div className="constrained-width relative z-10 flex w-full flex-col overflow-hidden px-5 py-20 pt-28 sm:p-4 sm:py-16">
        <Reveal>
          <h2 id="contact-title" className="mx-auto text-center text-3xl font-bold leading-6 md:text-4xl">
            Get in Touch
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-16 text-center text-2xl font-semibold leading-6">
            <span className="rounded-md text-blue-600 px-3 py-1 text-white">Whatsapp:</span> +639392878787
          </p>
        </Reveal>
        <p className="mx-auto mt-6 text-center text-2xl font-semibold leading-6">
          <span className="rounded-md text-blue-600 px-3 py-1 text-white">Email Address:</span> riconavarropasion737@gmail.com
        </p>
        <p className="mx-auto mt-6 text-center text-2xl font-semibold leading-6">
          <span className="rounded-md text-blue-600 px-3 py-1 text-white">
            LinkedIn:
          </span>{" "}riconavarropasion737@gmail.com
        </p>
      </div>
    </section>
  );
}
