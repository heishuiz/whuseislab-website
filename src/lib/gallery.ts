export function photoTransform(rotation: number, cropRight = 0, cropLeft = 0) {
  if (!rotation && !cropRight && !cropLeft) return undefined;
  const scale = (rotation ? 1.018 : 1) / (1 - (cropRight + cropLeft) / 100);
  const offset = ((cropRight - cropLeft) * scale) / 2;
  return `translateX(${offset}%) rotate(${rotation}deg) scale(${scale})`;
}
