/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        dangerouslyAllowSVG: true,
        qualities: [75, 85, 95],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i.scdn.co",
                port: "",
                pathname: "/image/**",
            },
            {
                protocol: "https",
                hostname: "roadmap.sh",
                port: "",
            },
            {
                protocol: "https",
                hostname:
                    "b700c33a8dd77e29da09cb700c5c6959.r2.cloudflarestorage.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                // Allow R2 public URLs (pub-*.r2.dev pattern)
                hostname: "**.r2.dev",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "covers.openlibrary.org",
                port: "",
                pathname: "/b/**",
            },
        ],
    },
    agentRules: {
        agentRules: false,
    }
};

module.exports = nextConfig;
