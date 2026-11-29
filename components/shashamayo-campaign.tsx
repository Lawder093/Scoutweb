"use client";

import Link from "next/link";
import { Facebook, HandCoins, HeartHandshake, MapPin } from "lucide-react";
import { useSiteLocale } from "./site-locale";

const campaignUrl = "https://www.facebook.com/photo/?fbid=1581822990645739&set=a.553090213519027";

// Spanish campaign anchor: San José Xacxamayo.

export function ShashamayoCampaign() {
  const { copy } = useSiteLocale();
  const text = copy.home;

  return (
    <section id="shashamayo" data-glass-tone="dark" className="apple-module apple-module--primary py-24 text-white sm:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-start lg:gap-20">
          <div>
            <p className="eyebrow text-accent"><HeartHandshake size={14} aria-hidden="true" /> {text.campaignEyebrow}</p>
            <h2 className="display-title mt-5 text-5xl leading-[0.94] sm:text-7xl">{text.campaignTitle}</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">{text.campaignLead}</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/75">{text.campaignBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={campaignUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-extrabold text-ink transition-transform hover:-translate-y-0.5"><Facebook size={17} aria-hidden="true" /> {text.campaignFacebook}</a>
              <Link href="/donacion" className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-white/10">{text.otherWays}</Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[1.7rem] bg-white/10 p-6 ring-1 ring-white/10 sm:p-7">
              <HandCoins className="text-accent" size={25} aria-hidden="true" />
              <h3 className="mt-8 text-xl font-extrabold">{text.collectTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-white/75">{text.collectBody}</p>
            </article>
            <article className="rounded-[1.7rem] bg-white/10 p-6 ring-1 ring-white/10 sm:p-7">
              <MapPin className="text-accent" size={25} aria-hidden="true" />
              <h3 className="mt-8 text-xl font-extrabold">{text.whereTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-white/75">{text.whereBody}</p>
            </article>
            <article className="rounded-[1.7rem] bg-white/10 p-6 ring-1 ring-white/10 sm:col-span-2 sm:p-7">
              <HeartHandshake className="text-accent" size={25} aria-hidden="true" />
              <h3 className="mt-8 text-xl font-extrabold">{text.actionTitle}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">{text.actionBody}</p>
            </article>
          </div>
        </div>
        <p className="mt-10 border-t border-white/15 pt-5 text-sm leading-6 text-white/60">{text.campaignNote}</p>
      </div>
    </section>
  );
}
