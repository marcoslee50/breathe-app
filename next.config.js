/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // for the Docker image on Contabo
  reactStrictMode: true,
  async headers() {
    return [
      // Test addresses stay out of Google.
      { source: '/:path*', has: [{ type: 'host', value: '(.*)\\.wirralgardenproperty\\.co\\.uk' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      {
        // Service worker must be served from root with correct scope
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        // Security and PWA headers for all routes
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Required for DeviceMotion on iOS in some contexts
          { key: 'Permissions-Policy', value: 'accelerometer=*, gyroscope=*, magnetometer=*' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
