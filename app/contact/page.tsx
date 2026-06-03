import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import { Mail, Phone } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="bg-stone-950 text-white">
      <header className="bg-black bg-[url('/sub-header.jpg')] bg-cover bg-right bg-no-repeat text-white md:bg-bottom-right">
        <div className="section-shell">
          <div className="flex min-h-24 items-center justify-between py-4 pb-44">
            <SiteHeader absolute />
          </div>

          <div className="py-16 md:py-24">
            <div className="max-w-4xl">
              <p className="text-6xl font-bold uppercase text-lime-500">
                Contact
              </p>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                Connect with Cedar Security Inc. for professional security services,
                dependable coverage, and trusted support across British Columbia.
              </p>

              <hr className="mt-8 h-[2px] w-28 border-0 bg-lime-500" />

              <div className="mt-10 grid gap-6 md:max-w-3xl md:grid-cols-2">
                <div className="rounded-[2rem] border border-white/15 bg-black/45 p-8 backdrop-blur-sm transition hover:border-lime-500/40 hover:bg-black/55">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-lime-500">
                        <Mail className="h-7 w-7" strokeWidth={1.8} />
                    </div>

                    <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/60">
                        Email
                    </p>

                    <div className="mt-3 space-y-2 text-xl font-semibold leading-8 text-white">
                        <a
                        href="mailto:corey@cedarbrush.ca"
                        className="block transition hover:text-lime-400"
                        >
                        corey@cedarbrush.ca
                        </a>
                        <a
                        href="mailto:trev@cedarbrush.ca"
                        className="block transition hover:text-lime-400"
                        >
                        trev@cedarbrush.ca
                        </a>
                    </div>
                </div>
                <a
                  href="tel:604-704-6998"
                  className="rounded-[2rem] border border-white/15 bg-black/45 p-8 backdrop-blur-sm transition hover:border-lime-500/40 hover:bg-black/55"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-lime-500">
                    <Phone className="h-7 w-7" strokeWidth={1.8} />
                  </div>
                  <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/60">
                    Phone
                  </p>
                  <p className="mt-3 text-xl font-semibold text-white">
                    604-704-6998
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <footer
        id="footer"
        className="border-t border-white/10 bg-stone-950 py-8 text-white/70"
      >
        <div className="section-shell flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 Cedar Security Inc. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}