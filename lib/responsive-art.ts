import imageManifest from "@/lib/responsive-art.json";

type ArtMetadata = { width: number; height: number; variants: [number, string][] };
const manifest = imageManifest as unknown as Record<string, ArtMetadata>;

/** Browser-native responsive delivery. Full-resolution originals remain available. */
export function responsiveImageProps(
  source: string,
  sizes = "(max-width: 600px) 80vw, 420px",
  priority = false,
) {
  const art = manifest[source];
  const fallback = art?.variants.find(([width]) => width >= 480)?.[1] || source;
  return {
    src: fallback,
    srcSet: art ? [...art.variants.map(([width, url]) => `${url} ${width}w`), `${source} ${art.width}w`].join(", ") : undefined,
    sizes: art ? sizes : undefined,
    width: art?.width,
    height: art?.height,
    loading: priority ? "eager" as const : "lazy" as const,
    fetchPriority: priority ? "high" as const : undefined,
    decoding: "async" as const,
  };
}
