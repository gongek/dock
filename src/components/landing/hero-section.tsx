import { DockLogo } from "@/components/dock-logo";

export function HeroSection() {
  return (
    <section className="relative flex min-h-0 flex-1 flex-col justify-center px-6 py-16">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <h1
            data-landing-reveal="hero"
            className="max-w-3xl text-4xl font-medium tracking-tight text-zinc-100 sm:text-7xl sm:leading-[1.05]"
          >
            A site for your Meridian bot
          </h1>
          <p
            data-landing-reveal="hero"
            className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-xl sm:leading-8"
          >
            Staff handle cases in one place, and members get a clear page for
            appeals, tickets, and more.
          </p>
          <p
            data-landing-reveal="hero"
            className="mt-10 text-sm font-medium tracking-wide text-zinc-500 sm:text-base"
          >
            Coming soon
          </p>
        </div>
        <div
          data-landing-reveal="hero"
          className="flex justify-center lg:justify-end"
        >
          <DockLogo className="w-72 sm:w-80" backgroundBlur />
        </div>
      </div>
    </section>
  );
}
