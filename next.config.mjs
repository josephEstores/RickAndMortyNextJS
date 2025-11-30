/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverSourceMaps: false,
    },
    productionBrowserSourceMaps: false,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "rickandmortyapi.com",
                pathname: "/api/character/avatar/**"
            }
        ]
    }
};

export default nextConfig;
