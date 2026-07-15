/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable React Strict Mode to detect side-effects and deprecated APIs
    reactStrictMode: true,

    // Allow fetching images from external domains (e.g. AWS S3, Cloudinary)
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'avatars.githubusercontent.com',
            },
            {
                protocol: 'https',
                hostname: 's3.amazonaws.com',
            }
        ],
    },

    // Example of setting custom HTTP Headers for security
    async headers() {
        return [
            {
                // Apply these headers to all routes
                source: '/(.*)',
                headers: [
                    {
                        key: 'X-XSS-Protection',
                        value: '1; mode=block'
                    },
                    {
                        key: 'Content-Security-Policy',
                        // A strict CSP for FAANG-level security
                        value: "default-src 'self'; img-src 'self' https://*; script-src 'self' 'unsafe-eval' 'unsafe-inline';"
                    }
                ],
            },
        ];
    },
};

module.exports = nextConfig;
