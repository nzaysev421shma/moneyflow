let audioCtx: AudioContext | null = null

function ctx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

/** Короткий «клик» при нажатии на иконки */
export function playIconTap(variant: 'soft' | 'bright' = 'soft') {
  const c = ctx()
  if (c.state === 'suspended') void c.resume()

  const osc = c.createOscillator()
  const g = c.createGain()
  osc.connect(g)
  g.connect(c.destination)

  osc.type = 'sine'
  osc.frequency.value = variant === 'bright' ? 660 : 520

  const t0 = c.currentTime
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(0.07, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07)

  osc.start(t0)
  osc.stop(t0 + 0.08)
}

/** Удаление / опасное действие */
export function playIconDelete() {
  const c = ctx()
  if (c.state === 'suspended') void c.resume()

  const osc = c.createOscillator()
  const g = c.createGain()
  osc.connect(g)
  g.connect(c.destination)

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(220, c.currentTime)
  osc.frequency.exponentialRampToValueAtTime(120, c.currentTime + 0.1)

  const t0 = c.currentTime
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12)

  osc.start(t0)
  osc.stop(t0 + 0.14)
}
