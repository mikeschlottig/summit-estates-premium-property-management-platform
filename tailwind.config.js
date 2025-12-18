/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
  	extend: {
  		fontFamily: {
  			sans: ['Inter', 'sans-serif'],
			display: ['Inter', 'system-ui', 'sans-serif'],
  			mono: ['JetBrains Mono', 'monospace']
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
        forest: {
          50: '#F2F4F3',
          100: '#E5E9E7',
          200: '#CCD4D0',
          300: '#99A9A1',
          400: '#667E72',
          500: '#334B49',
          600: '#293C3A',
          700: '#1F2D2C',
          800: '#1A3B2F',
          900: '#0F291E',
        },
        sand: {
          50: '#FAF9F8',
          100: '#F5F3F0',
          200: '#EBE7E0',
          300: '#DED9D1',
          400: '#D1CBC2',
          500: '#D6CFC7',
          600: '#BDB4A8',
          700: '#A3998A',
          800: '#8A7E6B',
          900: '#70634D',
        },
  			primary: {
  				DEFAULT: '#0F291E',
  				foreground: '#D6CFC7'
  			},
  			secondary: {
  				DEFAULT: '#D6CFC7',
  				foreground: '#0F291E'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			ring: 'hsl(var(--ring))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			accent: {
  				DEFAULT: '#334B49',
  				foreground: '#FFFFFF'
  			}
  		},
  		boxShadow: {
  			soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")]
}