import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { legacyBlogRedirects } from "./lib/legacy-redirects.mjs";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const migratedBlogPosts = JSON.parse(readFileSync(new URL("./content/blog/posts-summary.json", import.meta.url), "utf8"));

function getSupabaseHostname() {
  const value = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.hostname : null;
  } catch {
    return null;
  }
}

const supabaseHostname = getSupabaseHostname();
const isDevelopment = process.env.NODE_ENV !== "production";
const connectSources = [
  "'self'",
  "https://www.google-analytics.com",
  "https://region1.google-analytics.com",
  ...(supabaseHostname ? [`https://${supabaseHostname}`] : []),
];
const frameSources = [
  "'self'",
  "https://drive.google.com",
  "https://docs.google.com",
  // Only public documents in our configured storage bucket may be embedded.
  ...(supabaseHostname ? [`https://${supabaseHostname}/storage/v1/object/public/content-assets/`] : []),
];
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com`,
      `connect-src ${connectSources.join(" ")}`,
      `frame-src ${frameSources.join(" ")}`,
      ...(isDevelopment ? [] : ["upgrade-insecure-requests"]),
    ].join("; "),
  },
  ...(isDevelopment ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" }]),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  outputFileTracingRoot: projectRoot,
  poweredByHeader: false,
  async redirects() {
    return [
      ...legacyBlogRedirects(migratedBlogPosts),
      { source: "/asociacion", destination: "/curriculum-institucional#proposito", permanent: true },
      { source: "/historia", destination: "/curriculum-institucional#historia", permanent: true },
      { source: "/escultismo", destination: "/cde/mexico", permanent: true },
      {
        source: "/donataria-donaciones",
        destination: "/donacion",
        permanent: true,
      },
      {
        source: "/centro-de-desarrollo-escultista-primero-de-puebla",
        destination: "/cde/mexico",
        permanent: true,
      },
      {
        source: "/documentos",
        destination: "/biblioteca",
        permanent: true,
      },
      {
        source: "/politica-de-privacidad",
        destination: "/legal/politica-de-privacidad",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Public editorial images change rarely; keeping optimized variants for a
    // day avoids repeated upstream downloads from Supabase Storage.
    minimumCacheTTL: 86400,
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [32, 48, 64, 96, 128, 160, 256, 384],
    remotePatterns: [
      ...(supabaseHostname ? [{ protocol: "https", hostname: supabaseHostname, pathname: "/**" }] : []),
      { protocol: "https", hostname: "escultista.org", pathname: "/**" },
    ],
  },
};

export default nextConfig;
