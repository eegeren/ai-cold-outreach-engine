import Link from "next/link";

import { CTA } from "@/components/marketing/cta";
import { FAQ } from "@/components/marketing/faq";
import { Features } from "@/components/marketing/features";
import { Hero } from "@/components/marketing/hero";
import { Pricing } from "@/components/marketing/pricing";
import { Problem } from "@/components/marketing/problem";
import { Solution } from "@/components/marketing/solution";
import { Workflow } from "@/components/marketing/workflow";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="pb-16 pt-6">
      <div className="container-shell space-y-8">
        <header className="flex items-center justify-between rounded-full border border-white/60 bg-white/70 px-5 py-3 backdrop-blur">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
            SignalStack
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#product">Product</a>
            <a href="#workflow">Workflow</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </header>
        <Hero />
        <Problem />
        <Solution />
        <div id="product">
          <Features />
        </div>
        <div id="workflow">
          <Workflow />
        </div>
        <div id="pricing">
          <Pricing />
        </div>
        <FAQ />
        <CTA />
      </div>
    </main>
  );
}
