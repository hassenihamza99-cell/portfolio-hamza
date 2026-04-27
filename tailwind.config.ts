import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: '#8BAF8B',
        'sage-light': '#C8DBBF',
        'sage-xlight': '#EFF5EC',
        clay: '#C9956A',
        'clay-light': '#F2E3D4',
        ink: '#1E2420',
        'ink-mid': '#3A4440',
        mist: '#F7F5F2',
      },
      fontFamily: {
        serif: ['DM Serif Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
