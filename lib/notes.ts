import type { ComponentType } from "react";
import MicrosoftInnovationHubTai from "@/content/blog/microsoft-innovation-hub-tai";

export type Note = {
  slug: string;
  title: string;
  date: string;
  lang: string;
  Content: ComponentType;
  original?: { publisher: string; href: string };
};

export const notes: Note[] = [
  {
    slug: "microsoft-innovation-hub-tai",
    title: "微軟創新中心 TAI 經驗分享",
    date: "Jun 11, 2025",
    lang: "zh-Hant",
    Content: MicrosoftInnovationHubTai,
    original: {
      publisher: "微軟實習｜未來生涯體驗計劃",
      href: "https://medium.com/@msstudentprogram/%E5%BE%AE%E4%BD%A0%E4%B8%8D%E5%8F%AF-%E5%AF%A6%E7%BF%92%E7%94%9F%E5%BF%83%E5%BE%97%E5%88%86%E4%BA%AB-%E7%AB%99%E5%9C%A8%E5%B7%A8%E4%BA%BA%E7%9A%84%E8%82%A9%E8%86%80%E4%B8%8A%E7%9C%8B%E4%B8%96%E7%95%8C-%E5%BE%AE%E8%BB%9F%E5%89%B5%E6%96%B0%E4%B8%AD%E5%BF%83-tai-%E7%B6%93%E9%A9%97%E5%88%86%E4%BA%AB-9f23794d356f",
    },
  },
];

export function findNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}
