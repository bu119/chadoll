import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// 우리 홈페이지에서 온 것만 불러온다. 다른 곳의 사진·스크립트를 쓰게 되면 여기에 그 주소를 더한다.
// 페이지를 미리 만들어 두어서 Next가 넣는 인라인 스크립트는 허용한다('unsafe-inline'). 개발할 때만 React가 eval을 쓴다.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** 모든 페이지에 붙이는 보안 헤더 */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // 다른 사이트가 우리 화면을 끼워 넣지 못하게 한다 (frame-ancestors 를 모르는 옛 브라우저용)
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
      // 일기의 옛 주소. 이미 보낸 링크와 검색 결과가 새 주소로 열리게 한다.
      { source: "/stories/:path*", destination: "/diaries/:path*", permanent: true },
      // 일기 쓰는 곳의 처음 주소
      { source: "/nuna", destination: "/diaries/new", permanent: false },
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
