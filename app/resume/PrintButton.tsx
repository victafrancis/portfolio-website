'use client'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="hidden rounded-full border border-black/20 px-4 py-2 font-mono text-xs text-black/70 hover:border-black/50 sm:inline-block"
    >
      print
    </button>
  )
}
