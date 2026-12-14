// The email address is never written in the page as plain text, so simple scrapers
// that read the HTML don't find it. It is put together in the browser only when
// someone presses "show email" or "copy email".
const PARTS = ['moc.liamg', '54atcivsicnarf']

const flip = (s: string) => s.split('').reverse().join('')

export function revealEmail() {
  return `${flip(PARTS[1])}@${flip(PARTS[0])}`
}
