const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}');

/** Procura um arquivo em qualquer subpasta de src/assets/images/. Retorna null se ainda não existir. */
export async function findImage(file?: string): Promise<ImageMetadata | null> {
  if (!file) return null;
  const key = Object.keys(files).find((k) => k.endsWith('/' + file));
  return key ? (await files[key]()).default : null;
}
