import type { NextConfig } from "next";

/** Old product URLs that were merged into the card that remains. */
const merged: ReadonlyArray<readonly [string, string]> = [
  ["mini-croissante", "pateuri-mici-cu-susan"],
  ["rulou-cu-nuca", "strudel-cu-mere"],
  ["covrigei-cu-susan", "simit"],
  ["covrigei-cu-mac", "covrig-impletit"],
  ["baclava-rulata-cu-fistic", "kadaif"],
  ["pogacele-cu-susan", "pateu-lung-cu-susan"],
  ["bilute-cu-susan", "pateu-lung-cu-susan"],
  ["grisine-cu-susan", "pateu-lung-cu-susan"],
  ["rulou-foietaj-glazurat", "rulou-foietaj-cu-fistic"],
  ["mini-tort-glazurat", "mini-tort-cu-fructe"],
  ["mini-tort-rosu", "mini-tort-cu-fructe"],
];

const nextConfig: NextConfig = {
  images: {
    /* Required from Next 16: the only qualities the optimizer will serve. */
    qualities: [70, 85],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...merged.map(([from, to]) => ({
        source: `/produse/${from}`,
        destination: `/produse/${to}`,
        permanent: true,
      })),
      /* No longer sold. The photo stays in the shop gallery. */
      { source: "/produse/chifla-lunga-cu-susan", destination: "/produse?categorie=covrigi", permanent: true },
    ];
  },
};

export default nextConfig;
