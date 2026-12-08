import { useState } from 'react'
import type { FormEvent } from 'react'
import { Arrow } from './Header'

const field =
  'mt-2 block h-12 w-full rounded-[3px] border border-[var(--line)] bg-white px-4 text-[15px] outline-none transition-colors focus:border-[var(--ink)]'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-36">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-[var(--line)] pt-16 md:pt-24">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="display text-[28px] md:text-[40px]">
            Planning a project
            <br />
            <span className="text-[var(--red)]">in the Kingdom?</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-[16.5px] leading-relaxed text-[var(--mute)]">
            Tell us about the space. Our team in Riyadh will come back with a recommendation, a layout and a quote.
          </p>

          <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">Sales</dt>
              <dd className="mt-2 text-[15.5px]">
                <a href="mailto:sales@leyardme.sa" className="link-u">
                  sales@leyardme.sa
                </a>
                <br />
                <a href="tel:+966555902751" className="link-u">
                  +966 555 902 751
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">Service</dt>
              <dd className="mt-2 text-[15.5px]">
                <a href="mailto:support-emea@leyardgroup.com" className="link-u">
                  support-emea@leyardgroup.com
                </a>
                <br />
                <span className="text-[var(--mute)]">Local service line: to confirm</span>
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">Office</dt>
              <dd className="mt-2 text-[15.5px]">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</dd>
            </div>
          </dl>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div className="flex h-full min-h-[360px] flex-col justify-center rounded-[3px] bg-[var(--soft)] p-8 md:p-12">
              <p className="display text-[22px]">Thank you</p>
              <p className="mt-4 max-w-[40ch] text-[16px] text-[var(--mute)]">
                This is a prototype, so nothing was sent. On the live site, the Riyadh sales team would reply within one working day.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-x-5 gap-y-6 rounded-[3px] bg-[var(--soft)] p-6 sm:grid-cols-2 md:p-10">
              <label className="text-[13.5px] font-medium">
                Full name
                <input required className={field} autoComplete="name" />
              </label>
              <label className="text-[13.5px] font-medium">
                Company
                <input className={field} autoComplete="organization" />
              </label>
              <label className="text-[13.5px] font-medium">
                Work email
                <input required type="email" className={field} autoComplete="email" />
              </label>
              <label className="text-[13.5px] font-medium">
                Phone
                <input type="tel" className={field} autoComplete="tel" placeholder="+966" />
              </label>
              <label className="text-[13.5px] font-medium sm:col-span-2">
                What kind of space?
                <select className={field} defaultValue="">
                  <option value="" disabled>
                    Choose an option
                  </option>
                  <option>Control room</option>
                  <option>Boardroom or meeting room</option>
                  <option>Lobby, museum or visitor centre</option>
                  <option>Retail or showroom</option>
                  <option>Stadium, arena or event</option>
                  <option>Outdoor or DOOH</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="text-[13.5px] font-medium sm:col-span-2">
                Tell us about the project
                <textarea rows={4} className={`${field} h-auto py-3`} placeholder="Size, location, timeline" />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                <p className="text-[12.5px] text-[var(--mute)]">We reply within one working day.</p>
                <button className="inline-flex h-12 items-center gap-3 rounded-[3px] bg-[var(--red)] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#93202a]">
                  Send to sales <Arrow />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
