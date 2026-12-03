import type { Metadata } from "next";
import { site } from "@/data/site";

const openGraphImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Smith Ishaku, Web Developer, Creative Designer and Technical Support Specialist",
} as const;

type OpenGraphCopy = {
  title: string;
  description: string;
  path: string;
};

type TwitterCopy = Omit<OpenGraphCopy, "path">;

export function createOpenGraph({ title, description, path }: OpenGraphCopy) {
  return {
    type: "website",
    siteName: `${site.name} | ${site.brand}`,
    url: path,
    locale: "en_NG",
    title,
    description,
    images: [openGraphImage],
  } satisfies NonNullable<Metadata["openGraph"]>;
}

export function createTwitter({ title, description }: TwitterCopy) {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [openGraphImage.url],
  } satisfies NonNullable<Metadata["twitter"]>;
}
