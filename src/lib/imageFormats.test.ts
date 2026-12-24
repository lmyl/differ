import { describe, expect, it } from "vitest";
import { isSupportedImageFilename } from "./imageFormats";

describe("isSupportedImageFilename", () => {
  it.each([
    "image.png",
    "image.jpg",
    "image.jpeg",
    "image.webp",
    "image.gif",
    "image.heic",
    "image.heif",
    "IMAGE.HEIC",
    "IMAGE.HEIF",
  ])("accepts %s", (name) => {
    expect(isSupportedImageFilename(name)).toBe(true);
  });

  it.each([
    "image",
    "image.",
    ".hidden",
    "image.txt",
    "image.heics",
    "._image.jpg",
    "._IMG_1394.heic",
    "._IMAGE.HEIF",
  ])("rejects %s", (name) => {
    expect(isSupportedImageFilename(name)).toBe(false);
  });
});
