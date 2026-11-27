import { useSyncExternalStore } from 'react'

// One short status line at a time, shown by <Toast /> and announced politely
let message = ''
let stamp = 0
const listeners = new Set<() => void>()

export function say(text: string) {
  message = text
  stamp++
  listeners.forEach(fn => fn())
}

export function useToast() {
  return useSyncExternalStore(
    fn => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    () => `${stamp}\u0000${message}`,
    () => `0\u0000`
  )
}

/** Copies text, falling back to a hidden selection where the Clipboard API needs a secure context */
export async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    say(`Copied: ${text}`)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;top:-200px;opacity:0'
    document.body.appendChild(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    say(ok ? `Copied: ${text}` : text)
  }
}
