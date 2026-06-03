import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import {
  Shield,
  Truck,
  CalendarCheck,
  HardHat,
  ClipboardCheck,
  Clock3,
} from 'lucide-react'

const services = [
  {
    icon: Shield,
    title: 'Static Guard Services',
    text: 'Professional on-site guard coverage for commercial, industrial, and community environments requiring a consistent security presence.',
  },
  {
    icon: Truck,
    title: 'Mobile Patrol',
    text: 'Visible mobile patrol services designed to deter incidents, monitor property, and respond quickly across multiple locations.',
  },
  {
    icon: CalendarCheck,
    title: 'Event Security',
    text: 'Security support for public gatherings, private events, and Indigenous or cultural events with a respectful and professional approach.',
  },
  {
    icon: HardHat,
    title: 'Industrial Site Security',
    text: 'Security services for oil and gas, construction, and resource-sector sites where safety, access, and site control are critical.',
  },
  {
    icon: ClipboardCheck,
    title: 'Access Control & Visitor Management',
    text: 'Structured entry monitoring, credential checks, visitor logging, and access-point management for secure operations.',
  },
  {
    icon: Clock3,
    title: '24/7 Shift Coverage',
    text: 'Reliable around-the-clock coverage with dependable staffing for day, night, and rotating security requirements.',
  },
]

export default function ServicesPage() {
  return (
    <main className="bg-[#f6f0e8] text-stone-900">
      <header className="bg-black text-white bg-[url('/sub-header.jpg')] md:bg-bottom-right bg-cover bg-right bg-no-repeat">
        <div className="section-shell">
          <div className="flex min-h-24 items-center justify-between py-4 pb-44">
            <SiteHeader absolute />
          </div>

          <div className="py-16 md:py-24">
            <div className="max-w-4xl">
              <p className="text-6xl uppercase font-bold text-lime-500">
                Our Services
              </p>

              <p className="mt-8 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
                We provide dependable, professional security solutions across British
                Columbia with services designed for worksites, events, businesses,
                and community-focused environments.
              </p>

              <hr className="mt-8 h-[2px] w-28 border-0 bg-lime-500" />
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-20 md:py-24">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
              What We Offer
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <article
                  key={service.title}
                  className="group rounded-[2rem] border border-stone-200 bg-[#f8f5ef] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-950 text-lime-500">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-stone-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-stone-700">
                    {service.text}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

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