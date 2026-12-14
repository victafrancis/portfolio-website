/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // dev server opened from the phone through Tailscale
  allowedDevOrigins: ['desktop-qqupu5i.tailf1e803.ts.net', '100.101.135.12', 'desktop-qqupu5i'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
