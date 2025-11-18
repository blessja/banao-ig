import type { Config } from "tailwindcss";
import typographyPlugin from "./tailwind_plugins/typography";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        xll: "1500px",
      },
    },
    extend: {
      colors: {
        "cool-blue": "#E8F0FE80",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        inter: "Inter, sans-serif",
        "helvetica-neue": '"Helvetica Neue", Helvetica, sans-serif',
      },

      borderRadius: {
        "custom-top-right": "60rem",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "spin‑slow": "spin 300ms linear infinite",
      },
      spacing: {
        "0": "0",
        "05": "0.125rem", // 2px
        "1": "0.25rem", // 4px
        "2": "0.5rem", // 8px
        "2.75": "0.6875rem", // 11px
        "3": "0.75rem", // 12px
        "4": "1rem", // 16px
        "5": "1.25rem", // 20px
        "6": "1.5rem", // 24px
        "7": "1.75rem", // 28px
        "8": "2rem", // 32px
        "9": "2.25rem", // 36px
        "10": "2.5rem", // 40px
        "11": "2.75rem", // 44px
        "12": "3rem", // 48px
        "13": "3.25rem", // 52px
        "14": "3.5rem", // 56px
        "15": "3.75rem", // 60px
        "16": "4rem", // 64px
        "17": "4.25rem", // 68px
        "18": "4.5rem", // 72px
        "19": "4.75rem", // 76px
        "20": "5rem", // 80px
        "21": "5.25rem", // 84px
        "22": "5.5rem", // 88px
        "23": "5.75rem", // 92px
        "24": "6rem", // 96px
        "25": "6.25rem", // 100px
        "26": "6.5rem", // 104px
        "27": "6.75rem", // 108px
        "28": "7rem", // 112px
        "29": "7.25rem", // 116px
        "30": "7.5rem", // 120px
        "31": "7.75rem", // 124px
        "32": "8rem", // 128px
        "33": "8.25rem", // 132px
        "34": "8.5rem", // 136px
        "35": "8.75rem", // 140px
        "36": "9rem", // 144px
        "37": "9.25rem", // 148px
        "38": "9.5rem", // 152px
        "39": "9.75rem", // 156px
        "40": "10rem", // 160px
        "105": "26rem", // 416px
        "140": "40rem", // 640px
        "160": "50rem", // 800px
        "180": "80rem", // 1280px
        "200": "90rem", // 1440px
      },
      backgroundImage: {
        "landingpage-gradient": "linear-gradient(to right, #6F0CD3,#39B4BF )",
        circle:
          "linear-gradient(30deg,rgba(255, 255, 255, 0.2),rgba(111, 12, 211, 0.1),rgba(57,180, 191, 0.4))",
        "card-gradinet":
          "linear-gradient(rgba(236, 133, 245, 0.3),rgba(251, 126, 176, 0.3),rgba(252, 159, 150, 0.3),rgba(255, 188, 136, 0.3),rgba(255, 200, 106, 0.3))",
        ccc: "linear-gradient(rgba(236, 133, 245, 0.9),rgba(251, 126, 176, 0.9),rgba(252, 159, 150, 0.9),rgba(255, 188, 136, 0.9),rgba(255, 200, 106, 0.9))",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), typographyPlugin],
} satisfies Config;

export default config;
