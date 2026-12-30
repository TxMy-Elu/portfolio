import Image from 'next/image'
import { profile } from '@/lib/content'
import HeroDepth from './HeroDepth'

/* eslint-disable @next/next/no-img-element -- plain SVG files, nothing to optimise */
export default function Hero() {
  return (
    <section id="top" className="hero">
      <HeroDepth />
      <div aria-hidden className="absolute inset-0">
        <img src="/scene/etoiles.svg" alt="" width={1440} height={480} className="hero-stars" />
        <span className="hero-moon" />
        <img src="/scene/metz-topo.svg" alt="" width={2880} height={502} className="hero-city" />
        <img src="/scene/quai.svg" alt="" width={7000} height={277} className="hero-quay" />
      </div>

      <div className="wrap relative h-full">
        <div className="relative z-10 pt-[calc(4rem+clamp(1.5rem,5svh,4rem))]">
          <h1 className="max-w-[13ch] text-[clamp(2.625rem,5.5vw,5rem)]">
            J’aide à piloter des projets que je saurais coder.
          </h1>
          <p className="mt-5 max-w-[34ch] text-xl leading-normal text-[#e4ecff]">
            {profile.name}, assistant chef de projet informatique chez Batigère, à Metz.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#projets" className="btn">Voir mes projets</a>
            <a href="/cv" className="link inline-flex min-h-11 items-center font-semibold">Lire mon CV</a>
          </p>
        </div>
        <Image
          src="/scene/tom-muret.webp"
          alt="Tom en personnage 3D, lunettes rondes et casque autour du cou, assis en tailleur sur un muret avec son ordinateur portable"
          width={797}
          height={1000}
          preload
          sizes="(min-width: 52rem) 340px, 240px"
          className="hero-tom"
        />
      </div>
    </section>
  )
}
