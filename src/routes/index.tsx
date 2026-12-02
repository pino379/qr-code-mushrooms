import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Printer, RotateCcw, Sparkles } from 'lucide-react'

import { MushroomArt } from '@/components/mushroom-art'
import { MUSHROOMS, getSecretMessage } from '@/lib/mushrooms'
import { useProgress } from '@/lib/progress'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const { found, count, total, complete, ready, reset } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const pct = (count / total) * 100

  return (
    <main className="forest-bg min-h-screen">
      <div className="mx-auto max-w-4xl px-5 py-12 md:py-16">
        <header className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#b9c9a6]">
            Een spannende speurtocht
          </p>
          <h1 className="font-heading mt-3 text-5xl font-extrabold md:text-7xl">
            Schimmel jacht
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#d9cfb9]">
            Tien paddestoelen zijn verstopt. Bij elke paddestoel hangt een qr-code. 
            Scan ze allemaal en het bos vertelt je haar geheim.
          </p>
        </header>

        {/* Progress */}
        <section className="mt-10" aria-label="Progress">
          <div className="flex items-end justify-between">
            <span className="font-heading text-3xl font-extrabold">
              {ready ? count : '–'}
              <span className="text-[#9fb093]"> / {total}</span>
            </span>
            <span className="text-sm text-[#b9c9a6]">
              {!ready
                ? 'Je mandje aan het checken…'
                : complete
                  ? 'Mandje vol!'
                  : count === 0
                    ? 'Je mandje is leeg'
                    : `${total - count} still hiding`}
            </span>
          </div>
          <div
            className="mt-3 h-3 overflow-hidden rounded-full bg-[#2d3d31]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={count}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#e9a23b] to-[#d7362b] transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </section>

        {/* Secret */}
        {ready && complete && (
          <section className="animate-pop-in animate-glow mt-10 rounded-3xl border border-[#f0c86e]/50 bg-[#2a2416] p-8 text-center">
            <Sparkles className="mx-auto size-8 text-[#f0c86e]" />
            <h2 className="font-heading mt-3 text-2xl font-extrabold text-[#f0c86e]">
              The secret message
            </h2>
            <p className="font-heading mt-4 text-2xl leading-snug md:text-3xl">
              {getSecretMessage()}
            </p>
          </section>
        )}

        {/* Grid */}
        <section
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
          aria-label="Mushroom collection"
        >
          {MUSHROOMS.map((m) => {
            const isFound = ready && Boolean(found[m.number])
            return (
              <article
                key={m.number}
                className={
                  'flex flex-col items-center rounded-2xl border p-4 text-center transition ' +
                  (isFound
                    ? 'border-[#5e7a55] bg-[#26372b]'
                    : 'border-dashed border-[#3a4c3e] bg-[#1f2e24]')
                }
              >
                <span className="self-start text-xs font-semibold text-[#8ea283]">
                  #{m.number}
                </span>
                <MushroomArt
                  mushroom={m}
                  hidden={!isFound}
                  className={'size-20 ' + (isFound ? 'animate-sway' : '')}
                />
                <h3 className="font-heading mt-2 text-sm font-semibold leading-tight">
                  {isFound ? m.name : 'Verstopt'}
                </h3>
                {isFound && (
                  <p className="mt-1 text-[11px] italic text-[#a9b99c]">
                    {m.latin}
                  </p>
                )}
              </article>
            )
          })}
        </section>

        {!complete && ready && (
          <p className="mt-8 text-center text-[#b9c9a6]">
            Verzamel alle paddenstoelen om de geheime boodschap te onthullen.
          </p>
        )}

        <footer className="mt-14 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link
            to="/print"
            className="inline-flex items-center gap-2 rounded-full border border-[#3a4c3e] px-4 py-2 text-[#d9cfb9] hover:bg-[#26372b]"
          >
            <Printer className="size-4" /> Print the QR codes
          </Link>
          {ready && count > 0 && (
            <button
              type="button"
              onClick={() => {
                if (confirmReset) {
                  reset()
                  setConfirmReset(false)
                } else {
                  setConfirmReset(true)
                }
              }}
              onBlur={() => setConfirmReset(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[#3a4c3e] px-4 py-2 text-[#d9cfb9] hover:bg-[#26372b]"
            >
              <RotateCcw className="size-4" />
              {confirmReset ? 'Tap again to empty basket' : 'Start over'}
            </button>
          )}
        </footer>
        <p className="mt-4 text-center text-xs text-[#7f927f]">
          Voortgang wordt alleen op dit aparaat bewaard.
        </p>
      </div>
    </main>
  )
}
