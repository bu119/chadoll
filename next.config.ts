import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 사진 주제를 다시 나누면서 바뀐 옛 주소를 새 주소로 잇는다. (walks·cafe·friends 는 지금도 있는 주제)
  async redirects() {
    return [
      { source: "/moments/outdoors", destination: "/moments/walks", permanent: true },
      { source: "/moments/slow", destination: "/moments/cafe", permanent: true },
      { source: "/moments/company", destination: "/moments/friends", permanent: true },
      { source: "/moments/seasons", destination: "/moments/walks", permanent: true },
      { source: "/moments/closeup", destination: "/moments", permanent: true },
      { source: "/moments/faces", destination: "/moments", permanent: true },
      { source: "/moments/trips", destination: "/moments", permanent: true },
      { source: "/moments/weather", destination: "/moments", permanent: true },
    ];
  },
  partialPrefetching: true,
  // 휴대폰으로 올린 사진(Vercel Blob)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  // 올리기 화면은 사진을 한 장씩 보낸다. 휴대폰에서 줄여 보내므로 3MB 면 넉넉하다.
  experimental: {
    serverActions: { bodySizeLimit: "3mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
