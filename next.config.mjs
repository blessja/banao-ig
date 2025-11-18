import withPWA from "next-pwa";
import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: [
      "c6ae0d135eef9bdc101ca5a8896382dd.r2.cloudflarestorage.com",
    ],
  },
  turbo: false,
  // typescript : {
  //    ignoreBuildErrors: true,
  // }
};

const pwaConfig = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
})(nextConfig);

export default withSentryConfig(pwaConfig, {


org: "atg-75",
project: "javascript-nextjs",

silent: !process.env.CI,



widenClientFileUpload: true,


tunnelRoute: "/monitoring",

disableLogger: true,

automaticVercelMonitors: true,
});