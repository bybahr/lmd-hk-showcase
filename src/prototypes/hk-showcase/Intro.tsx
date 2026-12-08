import { useInView } from './hooks'

const stats = [
  { v: '1995', l: 'Leyard founded' },
  { v: '2012', l: 'Listed on the Shenzhen Stock Exchange (300296)' },
  { v: '51 / 49', l: 'Saudi joint venture with Engineer Holding Group' },
  { v: '0.9–3.9', u: 'mm', l: 'Pixel pitch range in the current line-up' },
]

export default function Intro() {
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-40">
      <div ref={ref} className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className={`rise col-span-12 lg:col-span-7 ${seen ? 'on' : ''}`}>
          <h2 className="display max-w-[18ch] text-[28px] md:text-[44px] xl:text-[52px]">
            Making the world more visual, <span className="text-[var(--red)]">from the Kingdom.</span>
          </h2>
          <div className="mt-10 grid max-w-[720px] gap-6 text-[16.5px] leading-relaxed text-[var(--mute)] md:grid-cols-2">
            <p>
              Leyard Middle East is the Saudi arm of Leyard, the display maker behind the screens of two Olympic Games and a World Cup
              final. We design, supply and install LED and LCD video walls across Saudi Arabia and the Gulf.
            </p>
            <p>
              With our own production in the Kingdom, we make LED video walls here for customers across the region, and back every
              project with local sales and service teams.
            </p>
          </div>
        </div>
        <figure
          className={`rise col-span-12 sm:col-span-8 sm:col-start-5 lg:col-span-4 lg:col-start-9 lg:mt-24 ${seen ? 'on' : ''}`}
          style={{ transitionDelay: '150ms' }}
        >
          <div className="scoop-tr aspect-[4/5] overflow-hidden [--r:56px]">
            <img src="/hk-showcase/photos/sls-expo-2024.jpg" alt="Leyard stand at SLS Expo 2024 in Riyadh" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-[13.5px] text-[var(--mute)]">On the Leyard stand at SLS Expo 2024, Riyadh.</figcaption>
        </figure>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-28 lg:grid-cols-4">
        {stats.map((s, k) => (
          <div
            key={s.l}
            className={`rise border-t border-[var(--ink)] pt-5 ${seen ? 'on' : ''}`}
            style={{ transitionDelay: `${250 + k * 90}ms` }}
          >
            <dt className="display text-[26px] md:text-[34px]">
              {s.v}
              {s.u && <span className="ml-1 font-sans text-[16px] normal-case tracking-normal text-[var(--mute)]">{s.u}</span>}
            </dt>
            <dd className="mt-3 max-w-[24ch] text-[14.5px] text-[var(--mute)]">{s.l}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-[12.5px] text-[var(--mute)]">Figures as published by Leyard on leyardhk.com and leyardme.sa. To confirm with the client before launch.</p>
    </section>
  )
}
