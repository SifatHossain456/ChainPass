import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { base: { blue: '#0052FF', dark: '#07071a', card: '#0f0f28', border: '#1e2044' } } } },
  plugins: [],
};
export default config;
