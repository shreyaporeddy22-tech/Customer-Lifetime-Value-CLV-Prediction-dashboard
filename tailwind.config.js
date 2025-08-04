module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#b8dcff",
          300: "#7cc0ff",
          400: "#3da0ff",
          500: "#0d7fff",
          600: "#0066ff",
          700: "#1f4e79", // Deep analytical blue
          800: "#1a3f63",
          900: "#1c3a5e",
          DEFAULT: "#1f4e79", // Deep analytical blue
        },
        secondary: {
          50: "#f0f8ff",
          100: "#e0f0ff",
          200: "#b8e0ff",
          300: "#7cc8ff",
          400: "#3db0ff",
          500: "#2e75b6", // Lighter analytical blue
          600: "#0066ff",
          700: "#0052cc",
          800: "#0047b3",
          900: "#003d99",
          DEFAULT: "#2e75b6", // Lighter analytical blue
        },
        accent: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#20c997", // Success teal
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
          DEFAULT: "#20c997", // Success teal
        },
        background: "#fafbfc", // Soft neutral background
        surface: "#ffffff", // Pure white surface
        text: {
          primary: "#1a202c", // Near-black primary text
          secondary: "#4a5568", // Medium gray secondary text
        },
        success: {
          50: "#f0fff4",
          100: "#c6f6d5",
          200: "#9ae6b4",
          300: "#68d391",
          400: "#48bb78",
          500: "#28a745", // Standard success green
          600: "#25855a",
          700: "#276749",
          800: "#22543d",
          900: "#1c4532",
          DEFAULT: "#28a745", // Standard success green
        },
        warning: {
          50: "#fffbf0",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#fd7e14", // Warm orange warning
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          DEFAULT: "#fd7e14", // Warm orange warning
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#dc3545", // Alert red error
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
          DEFAULT: "#dc3545", // Alert red error
        },
        border: {
          DEFAULT: "#e2e8f0", // Minimal border color
          light: "#f1f5f9",
          dark: "#cbd5e1",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        'jetbrains-mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'elevated': '0 10px 25px rgba(0, 0, 0, 0.1)',
        'glow-success': '0 0 8px rgba(40, 167, 69, 0.3)',
        'glow-warning': '0 0 8px rgba(253, 126, 20, 0.3)',
        'glow-error': '0 0 8px rgba(220, 53, 69, 0.3)',
      },
      animation: {
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
        'scale-micro': 'scale-micro 150ms ease-out',
      },
      keyframes: {
        'pulse-gentle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'scale-micro': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        },
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
        'ease-in-out': 'ease-in-out',
      },
      backdropBlur: {
        'panel': '8px',
      },
      borderWidth: {
        '3': '3px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}