import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "./client";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function sanityImageUrl(source: unknown) {
  if (!builder || !source) return "";
  return builder.image(source as never).width(1400).auto("format").url();
}
