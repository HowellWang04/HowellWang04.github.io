/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				// Body text uses the default "sans" family; headings use font-heading. Both are defined in global.css.
				sans: ["var(--font-body)"],
				heading: ["var(--font-heading)"],
			},
		},
	},
	plugins: [require("@tailwindcss/typography"),require("daisyui")],
	daisyui: {
		themes: [
			{
				"portfolio-light": {
					"color-scheme": "light",
					// Ink and paper, with one colour. The buttons (primary) are a warm grey-black, a step lighter than
					// the ink of the text, with paper words on it. The small things (accent: links, icons) are a
					// deep blue-grey, the navy of the sweater in the home page portrait, with a pale tint of it
					// (secondary). Text and outlines stay ink (base-content, neutral). The pop highlights (yellow, red,
					// blue) are in global.css. Project pages swap in a colour of their own.
					primary: "#33312E",
					"primary-content": "#FCF8EC",
					secondary: "#E0E9F1",
					"secondary-content": "#313F4D",
					accent: "#2B3D4C",
					"accent-content": "#FCF8EC",
					neutral: "#1C1B1A",
					"neutral-content": "#FCF8EC",
					"base-100": "#FCF8EC",
					"base-200": "#F1EAD9",
					"base-300": "#E4DAC4",
					"base-content": "#1C1B1A",
					// Controls and cards share one firm line and modest corners.
					"--rounded-btn": "0.5rem",
					"--rounded-box": "0.75rem",
					"--rounded-badge": "0.5rem",
					"--border-btn": "1.5px",
					info: "#DCE2DD",
					"info-content": "#3D4B44",
					success: "#E1E4D2",
					"success-content": "#4A5434",
					warning: "#EEDCC2",
					"warning-content": "#6B4A22",
					error: "#B5534A",
					"error-content": "#FFFFFF",
				},
			},
			{
				dark: {
					"color-scheme": "dark",
					// The same at night: the buttons turn a pale warm grey and the blue-grey lifts to a pale one, so
					// both read on the dark page.
					primary: "#DAD6CF",
					"primary-content": "#1E1F21",
					secondary: "#262F38",
					"secondary-content": "#EAE8E2",
					accent: "#A6B7C8",
					"accent-content": "#1B232C",
					neutral: "#2A2B2E",
					"neutral-content": "#EAE8E2",
					"base-100": "#1E1F21",
					"base-200": "#191A1C",
					"base-300": "#343538",
					"base-content": "#EAE8E2",
					"--rounded-btn": "0.5rem",
					"--rounded-box": "0.75rem",
					"--rounded-badge": "0.5rem",
					"--border-btn": "1.5px",
					info: "#8CAAB1",
					"info-content": "#172328",
					success: "#A3AE81",
					"success-content": "#1D2518",
					warning: "#D1A675",
					"warning-content": "#211B18",
					error: "#C65F5F",
					"error-content": "#FFFFFF",
				},
			},
		],
		darkTheme: "dark",
		logs: false, // Shows info about daisyUI version and used config in the console when building your CSS
	  }
}
