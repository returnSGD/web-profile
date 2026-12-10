(() => {
  const pointer = matchMedia('(hover: hover) and (pointer: fine)')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let target = null
  let face = null
  let bounds = null
  let frame = 0
  let x = 0
  let y = 0

  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    if (target) {
      target.removeAttribute('data-inspecting')
      for (const property of ['--inspect-rx', '--inspect-ry', '--inspect-x', '--inspect-y']) {
        face.style.removeProperty(property)
      }
    }
    target = face = bounds = null
  }

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !pointer.matches || reducedMotion.matches) return
    const next = event.target.closest('.inspect-target')
    if (next !== target) {
      reset()
      if (!next) return
      target = next
      face = target.querySelector('.inspect-control')
      bounds = target.getBoundingClientRect()
      target.setAttribute('data-inspecting', '')
    }
    if (!target) return
    x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    if (!frame) frame = requestAnimationFrame(() => {
      face.style.setProperty('--inspect-rx', `${(0.5 - y) * 22}deg`)
      face.style.setProperty('--inspect-ry', `${(x - 0.5) * 22}deg`)
      face.style.setProperty('--inspect-x', `${x * 100}%`)
      face.style.setProperty('--inspect-y', `${y * 100}%`)
      frame = 0
    })
  }, { passive: true })

  document.addEventListener('pointerout', (event) => {
    if (target && !target.contains(event.relatedTarget)) reset()
  })
  document.addEventListener('pointercancel', reset)
  window.addEventListener('blur', reset)
  window.addEventListener('scroll', reset, { passive: true, capture: true })
  window.addEventListener('resize', reset)
  pointer.addEventListener('change', reset)
  reducedMotion.addEventListener('change', reset)
})()
