import Image from 'next/image'
import { ShieldCheck, Cctv, Lock } from 'lucide-react'
import SiteHeader from '@/components/SiteHeader'

export default function Home() {
  return (
    <main>
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="section-shell">
          <div className="flex min-h-24 items-center justify-between">

            <SiteHeader absolute />

          </div>
        </div>
      </header>

      <section
        id="home"
        className="relative isolate overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(12, 12, 12, 0.82) 0%, rgba(12, 12, 12, 0.5) 46%, rgba(12, 12, 12, 0.15) 100%), url('hero-bg.jpg')",
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="section-shell relative z-10 grid min-h-screen gap-14 pt-40 pb-20 md:grid-cols-2 md:pt-82 md:pb-24">
          <div className="max-w-xl self-start text-left">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-none uppercase text-white md:text-6xl">
              <span className="text-lime-600">Rooted</span>
              <br />
              In Trust.
              <br />
              <span className="text-lime-600">Built For</span>
              <br />
              Protection.
            </h1>

            <hr className="mt-8 h-[2px] w-32 border-0 bg-lime-500" />

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col items-start gap-3 text-white">
                <ShieldCheck className="h-10 w-10 text-lime-500" strokeWidth={1.8} />
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-white/90">
                  Trusted
                  <br />
                  Professionals
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 text-white">
                <Cctv className="h-10 w-10 text-lime-500" strokeWidth={1.8} />
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-white/90">
                  Advanced
                  <br />
                  Solutions
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 text-white">
                <Lock className="h-10 w-10 text-lime-500" strokeWidth={1.8} />
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-white/90">
                  24/7
                  <br />
                  Protection
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/about" className="primary-button">
                Our Services
              </a>
              <a href="/contact" className="secondary-button">
                Contact
              </a>
            </div>
          </div>

          <div className="hidden md:block" />
        </div>
      </section>

      <section id="about" className="bg-[url('/trees.png')] bg-bottom-right bg-size-[50%_auto] bg-no-repeat py-24 text-stone-900 md:py-32">
        <div className="section-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
              Who We Are
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
              Protecting Communities. Creating Opportunities. Building Futures.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-stone-700">
            <p>
              Cedar Security Inc. was founded on a shared vision of creating meaningful opportunities for Indigenous people while delivering professional, reliable, and culturally grounded security services throughout British Columbia.
            </p>
            <p>
              The company is led by co-founders Corey Janvier and Trevor Rouberry, two business leaders whose long-standing friendship is built on mutual respect, trust, and a shared commitment to Indigenous economic development.
            </p>
            <a href="/about" className="primary-button">
                Learn More
            </a>
          </div>
        </div>
      </section>

      <footer
        id="footer"
        className="border-t border-white/10 bg-stone-950 py-8 text-white/70"
      >
        <div className="section-shell flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 Cedar Security Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#home" className="transition hover:text-white">
              Back to top
            </a>
            <a
              href="mailto:corey@cedarbrush.ca"
              className="transition hover:text-white"
            >
              corey@cedarbrush.ca
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}