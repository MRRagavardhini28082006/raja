export const imageUnavailableSrc = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660"><rect width="600" height="660" fill="#fff3f7"/><circle cx="300" cy="250" r="74" fill="#f4d8e3"/><path d="M260 250h80m-40-40v80" stroke="#a32659" stroke-width="10" stroke-linecap="round"/><text x="300" y="390" text-anchor="middle" fill="#6f5360" font-family="Arial,sans-serif" font-size="24">LUMORA</text><text x="300" y="430" text-anchor="middle" fill="#887781" font-family="Arial,sans-serif" font-size="16">Photo unavailable</text></svg>'
  )}`;

export function advanceProductImage(event, images) {
  const image = event.currentTarget;
  const nextIndex = Number(image.dataset.fallbackIndex ?? 0) + 1;
  image.dataset.fallbackIndex = String(nextIndex);
  image.src = images[nextIndex] ?? imageUnavailableSrc;
  if (nextIndex >= images.length) image.onerror = null;
}
