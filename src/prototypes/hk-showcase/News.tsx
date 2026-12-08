import { news } from './data'
import { Arrow } from './Header'

export default function News() {
  const [lead, ...rest] = news.slice(0, 3)
  return (
    <section id="press" className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-36">
      <div className="flex items-end justify-between gap-6 border-t border-[var(--line)] pt-16 md:pt-24">
        <h2 className="display text-[28px] md:text-[44px] xl:text-[52px]">Latest news</h2>
        <a href="#" className="mb-2 hidden items-center gap-2 text-[14.5px] font-medium text-[var(--red)] sm:inline-flex">
          <span className="link-u">All news</span> <Arrow />
        </a>
      </div>

      <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-12">
        <a href="#" className="group col-span-12 lg:col-span-6">
          <div className="scoop-tr aspect-[16/10] overflow-hidden [--r:64px]">
            <img src={lead.img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
          </div>
          <Meta date={lead.date} tag={lead.tag} />
          <h3 className="mt-3 max-w-[30ch] text-[22px] font-semibold leading-snug md:text-[26px]">{lead.title}</h3>
          <p className="mt-3 max-w-[52ch] text-[15.5px] text-[var(--mute)]">{lead.body}</p>
        </a>
        {rest.map((it, k) => (
          <a key={it.title} href="#" className={`group col-span-12 sm:col-span-6 lg:col-span-3 ${k === 1 ? 'lg:mt-28' : 'lg:mt-14'}`}>
            <div className="aspect-[4/5] overflow-hidden rounded-[3px]">
              <img src={it.img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
            </div>
            <Meta date={it.date} tag={it.tag} />
            <h3 className="mt-3 text-[18px] font-semibold leading-snug">{it.title}</h3>
            <p className="mt-2 text-[14.5px] text-[var(--mute)]">{it.body}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function Meta({ date, tag }: { date: string; tag: string }) {
  return (
    <p className="mt-5 flex gap-4 text-[13px]">
      <span className="font-semibold uppercase tracking-[0.08em] text-[var(--red)]">{tag}</span>
      <span className="text-[var(--mute)]">{date}</span>
    </p>
  )
}
