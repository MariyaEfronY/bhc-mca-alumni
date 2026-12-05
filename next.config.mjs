/** Static export: `npm run build` produces a plain HTML site in /out */
const nextConfig = { output: "export", images: { unoptimized: true }, eslint: { ignoreDuringBuilds: true } };
export default nextConfig;
