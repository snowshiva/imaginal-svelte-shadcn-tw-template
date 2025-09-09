# SvelteKit + shadcn/ui Boilerplate

A blazingly fast SvelteKit boilerplate with shadcn/ui components, Tailwind CSS, and TypeScript. Built for digital sovereignty and badass web applications.

## Getting Started

Install dependencies with bun (because it's fucking fast):

```bash
bun install
```

Start the development server:

```bash
bun run dev

# or start the server and open the app in a new browser tab
bun run dev --open
```

## Building

To create a production version of your app:

```bash
bun run build
```

You can preview the production build with:

```bash
bun run preview
```

## Tech Stack

- **SvelteKit** - The web framework that doesn't suck
- **shadcn/ui** - Beautiful, accessible components
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type safety for the win
- **Vite** - Lightning-fast build tool
- **Bun** - The fast JavaScript runtime

## Adding shadcn/ui Components

Add new components to your project:

```bash
bunx shadcn-svelte@latest add button
bunx shadcn-svelte@latest add card
bunx shadcn-svelte@latest add input
```

Browse all available components at [shadcn-svelte.com](https://shadcn-svelte.com)

## Project Structure

```
src/
├── routes/              # Page routes
├── lib/
│   ├── components/
│   │   └── ui/         # shadcn/ui components
│   ├── hooks/          # Custom hooks
│   ├── stores/         # Svelte stores
│   └── utils.ts        # Utility functions
├── app.html            # HTML template
└── app.css             # Global styles with Tailwind
```

## Configuration

- **shadcn/ui**: Configured in `components.json`
- **Tailwind**: Configured in `tailwind.config.js`
- **TypeScript**: Configured in `tsconfig.json`

Ready to build something that will change the world! 🚀
