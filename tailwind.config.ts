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
        primary: '#FF6B35',
        secondary: '#FFD700',
        accent: '#00F0FF',
        brutalist: {
          pink: '#FF6EC7',
          yellow: '#FFF500',
          green: '#00FF94',
          blue: '#00C2FF',
          purple: '#B066FF',
        },
      },
      boxShadow: {
        'brutal': '8px 8px 0px 0px #000',
        'brutal-lg': '12px 12px 0px 0px #000',
        'brutal-xl': '16px 16px 0px 0px #000',
      },
    },
  },
  plugins: [],
}
export default config
