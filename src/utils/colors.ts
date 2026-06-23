function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

export function getGradientColorAtX(colors: string[], x: number) {
  if (x <= 0) return colors[0];
  if (x >= 1) return colors[colors.length - 1];

  const segmentCount = colors.length - 1;
  const segmentSize = 1 / segmentCount;

  const index = Math.floor(x / segmentSize);
  const startColor = hexToRgb(colors[index]);
  const endColor = hexToRgb(colors[index + 1]);

  if (!startColor || !endColor) return colors[0];

  const localX = (x - index * segmentSize) / segmentSize;

  const r = startColor.r + (endColor.r - startColor.r) * localX;
  const g = startColor.g + (endColor.g - startColor.g) * localX;
  const b = startColor.b + (endColor.b - startColor.b) * localX;

  return rgbToHex(r, g, b);
}
