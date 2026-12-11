import { onMounted, onUnmounted } from 'vue'

export function useAos() {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-aos]'))

    // 1. Paksa semua elemen masuk ke state awal (tersembunyi & bergeser) sebelum di-observe
    elements.forEach((el) => {
      const type = el.getAttribute('data-aos') || 'fade-up'
      el.style.opacity = '0'
      el.style.willChange = 'opacity, transform'

      if (type === 'fade-up') el.style.transform = 'translate3d(0, 42px, 0)'
      else if (type === 'fade-right') el.style.transform = 'translate3d(-42px, 0, 0)'
      else if (type === 'fade-left') el.style.transform = 'translate3d(42px, 0, 0)'
      else if (type === 'zoom-in') el.style.transform = 'scale(0.9) rotate(1.5deg)'
      else if (type === 'flip-up') el.style.transform = 'perspective(900px) rotateX(14deg) translate3d(0, 32px, 0)'
    })

    // 2. Observer memicu transisi inline secara eksplisit saat masuk viewport
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const el = entry.target as HTMLElement
          const duration = Number(el.getAttribute('data-aos-duration') || 1100)
          const delay = Number(el.getAttribute('data-aos-delay') || 0)

          // Tunggu 2 frame agar browser selesai menggambar state opacity: 0
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition = `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`
              el.style.opacity = '1'

              if (el.classList.contains('hero-photo-box')) {
                el.style.transform = 'rotate(1.5deg)'
              } else {
                el.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
              }
            })
          })

          // Bersihkan inline transition setelah animasi selesai agar hover CSS berjalan normal
          setTimeout(() => {
            el.style.transition = ''
            el.style.willChange = 'auto'
            el.classList.add('aos-ready')
          }, duration + delay + 80)

          observer?.unobserve(el)
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      }
    )

    // Tunggu 1 frame setelah setup state awal sebelum mulai mengamati
    requestAnimationFrame(() => {
      elements.forEach((el) => observer?.observe(el))
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
