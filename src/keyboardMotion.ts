export const POINTER_FRAME_MS = 1000 / 60
export const KEYBOARD_PRESS_IMPULSE = 25

type Point = { x: number; y: number }
type PointerSurface = Pick<DOMRectReadOnly, "left" | "top" | "width" | "height">
type PressMotion = { lift: number; liftVelocity: number }

export function keyboardMatOffset({ x, y }: Point, strength = 1) {
  return { x: -x * 18 * strength, y: -y * 12 * strength }
}

export function stepKeyboardPress(motion: PressMotion, elapsed: number) {
  const dt = Math.min(elapsed, 32) / 1000
  motion.liftVelocity += (-motion.lift * 160 - motion.liftVelocity * 21) * dt
  motion.lift += motion.liftVelocity * dt
  if (Math.abs(motion.lift) < 0.015 && Math.abs(motion.liftVelocity) < 0.04) {
    motion.lift = motion.liftVelocity = 0
  }
}

const centered = (offset: number, size: number) =>
  Math.min(1, Math.max(0, offset / Math.max(size, 1))) - 0.5

export function stepKeyboardTilt(
  position: Point,
  pointer: Point | null,
  surface: PointerSurface,
  elapsed: number,
  strength = 1,
) {
  const targetX = pointer && strength ? centered(pointer.x - surface.left, surface.width) : 0
  const targetY = pointer && strength ? centered(pointer.y - surface.top, surface.height) : 0
  const follow = 1 - Math.pow(0.86, Math.min(elapsed / POINTER_FRAME_MS, 2))
  const step = (current: number, target: number) =>
    strength && Math.abs(current - target) > 0.001
      ? current + (target - current) * follow
      : target
  position.x = step(position.x, targetX)
  position.y = step(position.y, targetY)

  return {
    pitch: -position.y * 8 * strength,
    yaw: position.x * 10 * strength,
    roll: position.x * 0.9 * strength,
    settled: position.x === targetX && position.y === targetY,
  }
}
