import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { ArrowLeft, Printer } from 'lucide-react'

import { MushroomArt } from '@/components/mushroom-art'
import { MUSHROOMS } from '@/lib/mushrooms'

export const Route = createFileRoute('/print')({
  component: PrintPage,
  head: () => ({ meta: [{ title: 'Print the QR codes · Mushroom Hunt' }] }),
})

function PrintPage() {
  const [codes, setCodes] = useState<Record<number, string>>({})

  useEffect(() => {
    // QR codes point at this site's own address, so they work on any domain.
    const origin = window.location.origin
    Promise.all(
      MUSHROOMS.map(async (m) => {
        const svg = await QRCode.toString(`${origin}/m/${m.code}`, {
          type: 'svg',
          margin: 1,
          errorCorrectionLevel: 'M',
          color: { dark: '#1c2a20', light: '#ffffff' },
        })
        return [m.number, svg] as const
      }),
    ).then((entries) => setCodes(Object.fromEntries(entries)))
  }, [])

  return (
    <main className="print-sheet min-h-screen bg-[#f6f1e6] text-[#1c2a20]">
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            <ArrowLeft className="size-4" /> Back to the basket
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#1c2a20] px-5 py-2.5 font-semibold text-[#f3ead7]"
          >
            <Printer className="size-4" /> Print
          </button>
        </div>
        <h1 className="font-heading text-4xl font-extrabold">
          Mushroom Hunt QR codes
        </h1>
        <p className="no-print mt-2 text-[#4b5a4e]">
          Print this page, cut out the ten cards and hide them. Scanning a card
          adds that mushroom to the scanner's basket.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 print:grid-cols-3">
          {MUSHROOMS.map((m) => (
            <div
              key={m.number}
              className="flex break-inside-avoid flex-col items-center rounded-2xl border-2 border-dashed border-[#b7ab92] bg-white p-4 text-center"
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-xs font-bold text-[#7a6d55]">
                  #{m.number}
                </span>
                <MushroomArt mushroom={m} className="size-10" />
              </div>
              <div
                className="mt-2 aspect-square w-full max-w-[180px] [&>svg]:h-full [&>svg]:w-full"
                aria-label={`QR code for ${m.name}`}
                dangerouslySetInnerHTML={
                  codes[m.number] ? { __html: codes[m.number] } : undefined
                }
              />
              <p className="font-heading mt-2 font-semibold">{m.name}</p>
              <p className="text-[11px] italic text-[#6b6150]">{m.latin}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
