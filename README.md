# Lilac Homepage Clone

A pixel-perfect clone of the Lilac Squarespace template homepage built with Next.js 14 and Tailwind CSS.

## Project Structure

```
lilac-homepage-clone/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles with Tailwind directives
├── components/
│   ├── layout/            # Header, Footer components
│   ├── sections/          # Hero, About, Services, etc.
│   └── ui/                # Reusable UI components (Button, Card, Container)
├── public/
│   └── images/            # Static images
└── tailwind.config.ts     # Tailwind theme configuration
```

## Getting Started

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production Server

```bash
npm run start
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## Theme Configuration

Custom theme colors are configured in `tailwind.config.ts`:
- Primary colors (blue scale)
- Secondary colors (purple scale)
- Accent colors (yellow scale)

Font families are configured with CSS variables in `app/globals.css`.

## Requirements

- Node.js 18+ 
- npm or yarn

## License

This is a learning project for demonstration purposes.
