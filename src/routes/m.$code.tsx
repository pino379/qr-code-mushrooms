import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'

import { MushroomArt } from '@/components/mushroom-art'
import { findMushroomByCode } from '@/lib/mushrooms'
import { markFound, useProgress } from '@/lib/progress'

export const Route = createFileRoute('/m/$code')({
  component: ScanPage,
  head: () => ({ meta: [{ title: 'You found a mushroom! · Mushroom Hunt' }] }),
})

function ScanPage() {
  const { code } = Route.useParams()
  const mushroom = findMushroomByCode(code)
  const { count, total, complete, ready } = useProgress()
  const [isNew, setIsNew] = useState<boolean | null>(null)
  const recorded = useRef<number | null>(null)

  useEffect(() => {
    // Record once per mushroom, even if the effect runs twice in dev.
    if (!mushroom || recorded.current === mushroom.number) return
    recorded.current = mushroom.number
    setIsNew(markFound(mushroom.number))
  }, [mushroom])

  if (!mushroom) {
    return (
      <main className="forest-bg flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="font-heading text-4xl font-extrabold">
            That's not a mushroom…
          </h1>
          <p className="mt-3 text-[#d9cfb9]">
            This code doesn't match any of the ten. Keep looking!
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9a23b] px-6 py-3 font-semibold text-[#1c2a20]"
          >
            See your basket <ArrowRight className="size-4" />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="forest-bg flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[#b9c9a6]">
          {isNew === false ? 'Already in your basket' : 'You found'}
        </p>
        <div className="animate-pop-in mx-auto mt-6 w-48">
          <MushroomArt mushroom={mushroom} className="animate-sway w-full" />
        </div>
        <p className="mt-6 text-sm font-semibold text-[#8ea283]">
          Mushroom #{mushroom.number}
        </p>
        <h1 className="font-heading mt-1 text-4xl font-extrabold">
          {mushroom.name}
        </h1>
        <p className="mt-1 italic text-[#a9b99c]">{mushroom.latin}</p>
        <p className="mt-5 text-[#d9cfb9]">{mushroom.fact}</p>

        <div className="mt-8 rounded-2xl border border-[#3a4c3e] bg-[#1f2e24] p-5">
          {ready ? (
            complete ? (
              <p className="flex items-center justify-center gap-2 font-semibold text-[#f0c86e]">
                <Sparkles className="size-5" /> All {total} found! The secret is
                waiting.
              </p>
            ) : (
              <p className="text-[#d9cfb9]">
                <span className="font-heading text-2xl font-extrabold text-[#f3ead7]">
                  {count} / {total}
                </span>
                <br />
                {total - count} more to find
              </p>
            )
          ) : (
            <p className="text-[#b9c9a6]">Adding to your basket…</p>
          )}
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9a23b] px-6 py-3 font-semibold text-[#1c2a20] hover:bg-[#f0b04f]"
        >
          {complete ? 'Reveal the secret' : 'See your basket'}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </main>
  )
}
