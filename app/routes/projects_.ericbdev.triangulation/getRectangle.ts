// Returns an empty object when the element is missing; callers rely on the
// resulting NaN maths to fall back to their initial positions.
export const getRectangle = (element: Element | null | undefined) =>
  (element?.getBoundingClientRect() || {}) as DOMRect;
