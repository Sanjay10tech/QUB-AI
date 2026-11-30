import { site } from "@/data/site";
import OpenGraphImage from "./opengraph-image";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpenGraphImage;
