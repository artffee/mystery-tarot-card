export function cardImage(code: string, image?: string): string | undefined {
  if (image) return image;
  if (/^of(0\d|1\d|2[01])$/.test(code)) return `/images/office/${code}.webp`;
  if (/^cl(00|03|17)$/.test(code)) return `/images/coloring/${code}.webp`;
  if (/^bd0[123]$/.test(code)) return `/images/birthday/${code}.webp`;
  return ({ bk17: "/images/the-star.webp", bk04: "/images/the-emperor.jpg", cp17: "/images/cat-stellar.webp", akback: "/images/alien-back.jpg" } as Record<string, string>)[code];
}
