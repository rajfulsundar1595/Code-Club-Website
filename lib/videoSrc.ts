const IMAGE_EXTENSIONS = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i

/** Returns true when a media URL points to a supported image format. */
export function isImageUrl(url: string): boolean {
  return IMAGE_EXTENSIONS.test(url)
}
