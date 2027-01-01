import type { PointerEvent } from 'react'

/** Degrees the visitor has turned the globe by. The scene reads it every frame and eases it home. */
export const drag = { active: false, lng: 0, lat: 0 }

export const dragHandlers = {
  onPointerDown(event: PointerEvent) {
    drag.active = true
    event.currentTarget.setPointerCapture(event.pointerId)
  },
  onPointerMove(event: PointerEvent) {
    if (!drag.active) return
    drag.lng -= event.movementX * 0.35
    drag.lat = Math.max(-60, Math.min(60, drag.lat + event.movementY * 0.35))
  },
  onPointerUp() {
    drag.active = false
  },
  onPointerCancel() {
    drag.active = false
  },
}
