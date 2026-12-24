export const IMAGE_EXTENSIONS = new Set([
  "png",
  "jpg",
  "jpeg",
  "webp",
  "gif",
  "heic",
  "heif",
]);

export function isSupportedImageFilename(name: string): boolean {
  // macOS writes AppleDouble metadata files such as `._IMG_1234.heic`
  // on some external and non-Apple filesystems. They share the original
  // extension but do not contain image data.
  if (name.startsWith("._")) return false;

  const lastDot = name.lastIndexOf(".");
  if (lastDot < 0 || lastDot === name.length - 1) return false;

  return IMAGE_EXTENSIONS.has(name.slice(lastDot + 1).toLowerCase());
}
