import { useEffect, useRef } from 'react'

/**
 * Adds the `is-visible` class to elements with the `reveal` class
 * when they scroll into view, producing a gentle fade + translateY.
 * Returns a ref to attach to the scroll-root (optional, defaults to window).
 */
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current ?? document
    const items = Array.from(root.querySelectorAll('.reveal'))

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return ref
}