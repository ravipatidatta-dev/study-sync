export function isValidChatMessage(value) {
  return value && typeof value.text === 'string' && value.text.trim().length > 0 && value.text.length <= 1000;
}
export function isValidStroke(value) {
  return value && Array.isArray(value.points) && value.points.length >= 2 && value.points.length <= 500 &&
    value.points.every(p => Number.isFinite(p.x) && Number.isFinite(p.y) && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1) &&
    typeof value.color === 'string' && /^#[0-9a-f]{6}$/i.test(value.color) &&
    Number.isFinite(value.width) && value.width >= 1 && value.width <= 24;
}
