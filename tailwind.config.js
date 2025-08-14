/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      spacing: {
        '17': '68px'
      },
      fontFamily: {
        poppins: [
          'var(--font-poppins)'
        ],
        lato: [
          'var(--font-lato)'
        ],
        raleway: [
          'var(--font-raleway)'
        ],
        montserrat: [
          'var(--font-montserrat)'
        ]
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        placeholder: '#B4B4B4',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        },
        gray: {
          '10': '#E0E0E0',
          '20': '#CCCCCC',
          '30': '#B2B2B2',
          '40': '#989898',
          '50': '#7F7F7F',
          '60': '#545454',
          '70': '#434343',
          '80': '#333333',
          '90': '#222222',
          '100': '#141414',
          DEFAULT: '#656565'
        },
        dark: {
          '10': '#D4D4D4',
          '20': '#B7B7B7',
          '30': '#949494',
          '40': '#707070',
          '50': '#4C4C4C',
          '60': '#212121',
          '70': '#1B1B1B',
          '80': '#141414',
          '90': '#0D0D0D',
          '100': '#080808',
          DEFAULT: '#282828'
        },
        neutral: {
          '10': '#FFFFFF',
          '20': '#FFFFFF',
          '30': '#FFFFFF',
          '40': '#FFFFFF',
          '50': '#FFFFFF',
          '60': '#D5D5D5',
          '70': '#AAAAAA',
          '80': '#808080',
          '90': '#555555',
          '100': '#333333',
          DEFAULT: '#FFFFFF'
        },
        orange: {
          '10': '#FFE2CC',
          '20': '#FFCFAA',
          '30': '#FFB780',
          '40': '#FF9F55',
          '50': '#FF872A',
          '60': '#D55D00',
          '70': '#AA4A00',
          '80': '#803800',
          '90': '#552500',
          '100': '#331600',
          DEFAULT: '#FF6F00'
        },
        light: {
          '10': '#FEFEFE',
          '20': '#FDFDFD',
          '30': '#FCFCFC',
          '40': '#FBFBFB',
          '50': '#FAFAFA',
          '60': '#D0D0D0',
          '70': '#A6A6A6',
          '80': '#7D7D7D',
          '90': '#535353',
          '100': '#323232',
          DEFAULT: '#F9F9F9'
        },
        'tatarawa-blue': '#001F3F',
        'tatarawa-white': '#FFFFFF',
        'tatarawa-gray-200': '#E5E7EB',
        'tatarawa-border': '#EEEEEE',
        'tatarawa-light-gray': '#F4F8F8',
        'tatarawa-icon-blue': '#2685C0',
        'tatarawa-icon-bg': '#EEF8FF',
        'tatarawa-icon-bg-1': '#E2EAF3',
        'tatarawa-icon-text-2': '#D45C00',
        'tatarawa-icon-bg-2': '#FFF1E5',
        'tatarawa-icon-text-3': '#70008C',
        'tatarawa-icon-bg-3': '#F8DBFF',
        'tatarawa-activity-text-1': '#001F3F',
        'tatarawa-activity-bg-1': '#E2EAF3',
        'tatarawa-activity-text-2': '#027324',
        'tatarawa-activity-bg-2': '#D6FFE2',
        'star-yellow': '#FFD700'
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
    plugins: [import("tailwindcss-animate").default],
};
