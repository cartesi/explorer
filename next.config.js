const frameAncestors = "frame-ancestors 'self' https://app.safe.global;";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self';  
  font-src 'self';
  ${frameAncestors}
`;

/** @type {import('next').NextConfig} */
module.exports = {
    typedRoutes: true,
    reactStrictMode: true,
    // Do not generate the AGENTS.md / CLAUDE.md files next writes on "next dev".
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    // Next refuses dev-server requests from origins other than localhost. To
    // open the dev server from a phone on the same network (for example a
    // wallet's in-app browser at http://<host-ip>:3000/?walletDebug=1), run
    // `pnpm next:dev -H 0.0.0.0` and allow-list the host here.
    // allowedDevOrigins: ['<host-ip-here>'],
    // cdp-sdk (via wagmi's Base connector) imports optional @x402/* peers that
    // are not installed; keep it out of the server bundle.
    serverExternalPackages: ['@coinbase/cdp-sdk'],
    async headers() {
        return [
            {
                // Block framing of every route except by this origin and Safe.
                source: '/:path*',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: frameAncestors,
                    },
                ],
            },
            {
                source: '/manifest.json',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: ContentSecurityPolicy.replace(
                            /\s{2,}/g,
                            ' ',
                        ).trim(),
                    },
                ],
            },
            {
                source: '/api/:chain/stats',
                headers: [
                    {
                        key: 'Access-Control-Allow-Origin',
                        value: '*',
                    },
                    {
                        key: 'Access-Control-Allow-Methods',
                        value: 'GET, HEAD',
                    },
                    {
                        key: 'Access-Control-Allow-Headers',
                        value: 'Content-Type, Authorization',
                    },
                ],
            },
        ];
    },
};
