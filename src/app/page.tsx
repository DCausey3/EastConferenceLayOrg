import Image from 'next/image'
import Link from 'next/link'
import { Hero } from '@/components/Hero'
import { RegionalPresence } from '../components/RegionalPresence'
import { Officers } from '../components/Officers'
import { Meetings } from '../components/Meetings'
import { Events } from '../components/Events'
import { DocumentCenter } from '../components/ImportantDocs'
import { Contact } from '../components/Contact'

// Replace with real gallery images
const galleryHighlights = [
  { src: '/EastConferencePresident.jpg', alt: 'Lay members at annual conference', span: 'md:col-span-2 md:row-span-2' },
  { src: '/Convention1.jpg', alt: 'Worship service', span: '' },
  { src: '/EastConferenceFinacialSeceratry.jpg', alt: 'Community service day', span: '' },
]

// Advent weeks: set how many candles are lit (1-4)
const adventThemes = [
  { name: 'Hope', color: 'bg-purple-400' },
  { name: 'Peace', color: 'bg-purple-400' },
  { name: 'Joy', color: 'bg-pink-300' },
  { name: 'Love', color: 'bg-purple-400' },
]
const litCandles = 4 // Dec 19, 2026 is in the 3rd week of Advent (4th Sunday is Dec 20)

export default function HomePage() {
  return (
    <>
      <Hero />
      <Events />

      {/* Advent Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1033] via-[#1B365D] to-[#0E1F36] px-4 py-20 text-white">
        <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Advent &amp; Christmas Season
          </p>
          <h2 className="text-3xl font-bold md:text-5xl" style={{ fontFamily: 'Lora, serif' }}>
            A Season of Hope, Joy, and the Light of Christ
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/80">
            As we journey through Advent and celebrate the birth of Jesus, may hope, peace, joy, and love guide our worship, fellowship, and service to our neighbors.
          </p>

          {/* Candles */}
          <div className="mt-12 flex items-end justify-center gap-6 md:gap-10">
            {adventThemes.map((theme, i) => {
              const lit = i < litCandles
              return (
                <div key={theme.name} className="flex flex-col items-center">
                  {/* Flame */}
                  <div className="relative mb-1 h-8 w-5">
                    {lit && (
                      <div className="advent-flame absolute inset-0 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-orange-400 via-yellow-300 to-yellow-100 shadow-[0_0_24px_8px_rgba(212,175,55,0.5)]" />
                    )}
                  </div>
                  {/* Candle */}
                  <div className={`h-24 w-6 rounded-t-sm md:h-28 ${lit ? theme.color : 'bg-white/20'}`} />
                  <span className="mt-3 text-xs font-semibold uppercase tracking-widest text-[#F3EEDD]">
                    {theme.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <style>{`
          @keyframes flicker {
            0%, 100% { transform: scale(1) rotate(-1deg); opacity: 1; }
            50% { transform: scale(1.08) rotate(1deg); opacity: 0.9; }
          }
          .advent-flame { animation: flicker 2.2s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .advent-flame { animation: none; }
          }
        `}</style>
      </section>

      <Meetings />

      {/* Gallery Highlights */}
      <section className="bg-[#F3EEDD]/40 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#B8962E]">
              Moments Together
            </p>
            <h2 className="text-3xl font-bold text-[#1B365D] md:text-4xl" style={{ fontFamily: 'Lora, serif' }}>
              Life in the East Conference
            </h2>
          </div>

          <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4">
            {galleryHighlights.map((img) => (
              <div key={img.src} className={`relative overflow-hidden rounded-xl ${img.span}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-block rounded-full bg-[#1B365D] px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-[#D4AF37] hover:text-[#1B365D]"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <RegionalPresence />
      <Officers />
      <DocumentCenter />
      <Contact />
    </>
  )
}