import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import { ShieldCheck, Users, Handshake, Briefcase } from 'lucide-react'

export default function AboutPage() {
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
                About Us
              </p>

              <p className="mt-8 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
                Cedar Security Inc. was founded on a shared vision of creating meaningful
                opportunities for Indigenous people while delivering professional, reliable,
                and culturally grounded security services throughout British Columbia.
              </p>

              <hr className="mt-8 h-[2px] w-28 border-0 bg-lime-500" />
            </div>
          </div>
        </div>
      </header>

      <section className="py-20 md:bg-[length:40%_auto] md:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
              Our Story
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
              Protecting Communities. Creating Opportunities. Building Futures.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-stone-700">
            <p>
              The company is led by co-founders Corey Janvier and Trevor Rouberry,
              two business leaders whose long-standing friendship is built on mutual
              respect, trust, and a shared commitment to Indigenous economic development.
            </p>
            <p>
              Together, Corey and Trevor founded Cedar Security Inc. with the belief
              that security services can be about more than protection — they can be a
              vehicle for community empowerment.
            </p>
            <p>
              Their shared vision is to create sustainable careers, provide
              industry-leading training, and increase Indigenous representation within
              the security sector while delivering exceptional service to clients.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f0e8] py-20 md:py-24">
        <div className="section-shell grid gap-8 lg:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] md:p-10">
            <p className="text-2xl uppercase text-stone-500">
              Corey Janvier
            </p>
            <p className="mt-6 text-base leading-8 text-stone-700">
              Corey Janvier, an Indigenous entrepreneur and member of the Chipewyan
              Prairie Dene First Nation, has spent his career building businesses and
              partnerships that create employment, training, and long-term economic
              opportunities for Indigenous communities.
            </p>
            <p className="mt-4 text-base leading-8 text-stone-700">
              Through his leadership of multiple Indigenous-owned companies, Corey has
              become a strong advocate for economic reconciliation, workforce
              development, and Indigenous participation in major projects across Canada.
            </p>
          </article>

          <article className="rounded-[2rem] bg-stone-900 p-8 text-white shadow-[0_10px_40px_rgba(0,0,0,0.12)] md:p-10">
            <p className="text-2xl uppercase text-white/60">
              Trevor Rouberry
            </p>
            <p className="mt-6 text-base leading-8 text-white/80">
              Trevor Rouberry, President of Arrowhead Screening, brings extensive
              experience in security screening, workforce compliance, and operational
              excellence.
            </p>
            <p className="mt-4 text-base leading-8 text-white/80">
              Trevor has built a reputation for delivering dependable services while
              supporting workforce development initiatives that help individuals gain
              meaningful employment and career growth opportunities.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
              Our Mission
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
              Security with purpose beyond the contract.
            </h2>
          </div>

          <div className="mt-12 max-w-4xl space-y-6 text-base leading-8 text-stone-700">
            <p>
              At Cedar Security, we are committed to partnering with Indigenous
              communities, businesses, government agencies, and industry leaders to
              provide professional security solutions that are grounded in integrity,
              accountability, and cultural understanding.
            </p>
            <p>
              Our mission extends beyond security. We strive to build pathways to
              employment, develop future Indigenous leaders, and contribute to stronger,
              safer communities.
            </p>
            <p>
              Through mentorship, training, and meaningful partnerships, we are creating
              opportunities that have a lasting impact for generations to come.
            </p>
            <p>
              As a proudly Indigenous-owned company, Cedar Security Inc. stands for
              trust, professionalism, community, and economic reconciliation. Every
              contract we undertake is an opportunity to protect people, support
              communities, and create meaningful employment for Indigenous workers
              across British Columbia.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone-950 py-20 text-white md:py-24">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
              Cedar Security Inc.
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
              Protecting Communities. Creating Opportunities. Building Futures.
            </h2>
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