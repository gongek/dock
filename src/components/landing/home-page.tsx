import Link from "next/link";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingMotion } from "@/components/landing/landing-motion";
import {
  LEGAL_OWNER_NAME,
  LEGAL_OWNER_WEBSITE,
} from "@/lib/policiesConstants";

export function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col overflow-x-clip">
      <LandingMotion>
        <main className="flex min-h-full flex-1 flex-col">
          <HeroSection />
          <p className="shrink-0 pb-8 text-center text-xs tracking-wide text-zinc-600">
            © 2026 Dock is a product of{" "}
            <Link
              href={LEGAL_OWNER_WEBSITE}
              className="text-zinc-500 underline-offset-2 transition-colors hover:text-zinc-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {LEGAL_OWNER_NAME}
            </Link>
            .
          </p>
        </main>
      </LandingMotion>
    </div>
  );
}