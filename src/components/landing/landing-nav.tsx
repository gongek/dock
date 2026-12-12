import Link from "next/link";

export function LandingNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-6 pt-5 sm:pt-6">
      <Link
        href="/"
        className="transition-opacity hover:opacity-80"
        aria-label="Dock home"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/dock-logo.svg"
          alt=""
          width={36}
          height={36}
          className="size-8 sm:size-9"
        />
      </Link>
    </header>
  );
}