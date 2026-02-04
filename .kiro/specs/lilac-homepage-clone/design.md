# Design Document: Lilac Homepage Clone

## Overview

This design document outlines the architecture and implementation approach for cloning the Lilac Squarespace template homepage using Next.js 14 (App Router) and Tailwind CSS. The application will be a static, responsive website that replicates the visual design, layout, and interactions of the original template.

The implementation focuses on component-based architecture, responsive design patterns, and maintainable styling through Tailwind's utility-first approach.

## Architecture

### Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS v3.x
- **Language**: TypeScript for type safety
- **Package Manager**: npm or yarn
- **Image Optimization**: Next.js Image component

### Project Structure

```
lilac-homepage-clone/
├── app/
│   ├── layout.tsx          # Root layout with global styles
│   ├── page.tsx            # Homepage
│   └── globals.css         # Tailwind directives
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigation header
│   │   └── Footer.tsx      # Footer section
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── Button.tsx      # Reusable button component
│       ├── Card.tsx        # Reusable card component
│       └── Container.tsx   # Content container wrapper
├── public/
│   └── images/            # Placeholder images
├── tailwind.config.ts     # Tailwind configuration
└── package.json
```

## Components and Interfaces

### Core Layout Components

#### Header Component
```typescript
interface HeaderProps {
  logo?: string;
  navigationItems: NavigationItem[];
}

interface NavigationItem {
  label: string;
  href: string;
}
```

The Header component will include:
- Logo/brand name
- Navigation menu (desktop horizontal, mobile hamburger)
- Sticky positioning on scroll
- Smooth scroll to sections

#### Footer Component
```typescript
interface FooterProps {
  socialLinks?: SocialLink[];
  copyrightText: string;
}

interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
```

### Section Components

Each section will follow a consistent pattern:

```typescript
interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}
```

#### Hero Section
- Full viewport height or prominent above-the-fold presence
- Large heading with subheading
- Call-to-action button(s)
- Background image or gradient
- Responsive typography scaling

#### About Section
- Two-column layout (text + image)
- Responsive stacking on mobile
- Typography hierarchy for readability

#### Services/Features Section
- Grid layout (3 columns on desktop, 1-2 on mobile)
- Icon or image per service
- Title and description for each item

#### Portfolio/Gallery Section
- Masonry or grid layout
- Hover effects on images
- Responsive image sizing

#### Testimonials Section
- Card-based layout
- Quote styling
- Author attribution with optional avatar

#### Contact Section
- Contact form or contact information
- Social media links
- Map integration (optional)

### UI Components

#### Button Component
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}
```

#### Card Component
```typescript
interface CardProps {
  title?: string;
  description?: string;
  image?: string;
  className?: string;
  children?: React.ReactNode;
}
```

#### Container Component
```typescript
interface ContainerProps {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  children: React.ReactNode;
}
```

## Data Models

### Theme Configuration (Tailwind)

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#...',
          100: '#...',
          // ... color scale
          900: '#...',
        },
        secondary: {
          // ... color scale
        },
        accent: {
          // ... color scale
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      spacing: {
        // Custom spacing values if needed
      },
      fontSize: {
        // Custom font sizes matching the original
      },
    },
  },
}
```

### Content Data Structure

```typescript
interface PageContent {
  hero: HeroContent;
  about: AboutContent;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
  contact: ContactContent;
}

interface HeroContent {
  heading: string;
  subheading: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category?: string;
}

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Responsive Layout Consistency
*For any* viewport width, all sections should maintain proper layout without horizontal scrolling or broken layouts.
**Validates: Requirements 3.1, 3.2, 3.3, 3.4**

### Property 2: Theme Color Application
*For any* UI component using theme colors, the color should be defined in the Tailwind configuration and applied consistently throughout the application.
**Validates: Requirements 4.1, 4.3**

### Property 3: Image Aspect Ratio Preservation
*For any* image displayed on the page, the aspect ratio should be preserved across all viewport sizes without distortion.
**Validates: Requirements 7.3, 7.4**

### Property 4: Navigation Accessibility
*For any* interactive element (links, buttons), keyboard navigation should provide visible focus states and proper tab order.
**Validates: Requirements 6.4**

### Property 5: Section Order Consistency
*For any* page render, sections should appear in the same order as defined in the component structure.
**Validates: Requirements 5.1, 5.2**

### Property 6: Typography Scale Consistency
*For any* text element, font sizes should scale proportionally across breakpoints while maintaining readability.
**Validates: Requirements 2.2, 2.4**

### Property 7: Hover State Visibility
*For any* interactive element with a hover state, the hover effect should be visually distinct and match the original template.
**Validates: Requirements 6.1**

### Property 8: Semantic HTML Structure
*For any* page section, the HTML should use appropriate semantic elements (header, nav, main, section, footer, article).
**Validates: Requirements 8.1**

## Error Handling

### Image Loading
- Use Next.js Image component with proper fallbacks
- Implement loading states for images
- Handle missing images gracefully with placeholder

### Responsive Breakpoints
- Define clear breakpoint strategy matching Tailwind defaults
- Test edge cases at breakpoint boundaries
- Ensure no layout breaks between breakpoints

### Browser Compatibility
- Target modern browsers (last 2 versions)
- Use CSS features with broad support
- Provide fallbacks for advanced CSS features if needed

### Accessibility
- Ensure proper ARIA labels where needed
- Maintain color contrast ratios (WCAG AA minimum)
- Provide alt text for all images
- Support keyboard navigation

## Testing Strategy

### Unit Testing
- Test individual UI components (Button, Card, Container) for proper rendering
- Test component props and variants
- Test responsive behavior of components
- Use React Testing Library for component tests

### Property-Based Testing
- Property tests will validate universal behaviors across the application
- Each property test should run minimum 100 iterations
- Tests should be tagged with feature name and property reference

### Visual Regression Testing
- Compare screenshots of sections against original template
- Test across multiple viewport sizes
- Validate hover states and interactions

### Manual Testing Checklist
- Visual comparison with original template at multiple breakpoints
- Cross-browser testing (Chrome, Firefox, Safari, Edge)
- Mobile device testing (iOS and Android)
- Keyboard navigation testing
- Screen reader compatibility testing

### Testing Tools
- **Unit Tests**: Jest + React Testing Library
- **E2E Tests**: Playwright (optional for interaction testing)
- **Visual Testing**: Manual comparison with original template
- **Accessibility**: axe DevTools or Lighthouse

## Implementation Notes

### Responsive Design Strategy
- Mobile-first approach using Tailwind's responsive prefixes (sm:, md:, lg:, xl:, 2xl:)
- Breakpoints:
  - sm: 640px (small tablets)
  - md: 768px (tablets)
  - lg: 1024px (laptops)
  - xl: 1280px (desktops)
  - 2xl: 1536px (large desktops)

### Performance Considerations
- Use Next.js Image component for automatic optimization
- Implement lazy loading for below-the-fold images
- Minimize CSS bundle size through Tailwind's purge feature
- Use static generation for optimal performance

### Styling Approach
- Utility-first with Tailwind CSS
- Extract repeated patterns into components
- Use Tailwind's @apply directive sparingly for complex repeated patterns
- Maintain consistency through Tailwind configuration

### Content Strategy
- Use placeholder content that matches the structure of the original
- Maintain similar text lengths for layout accuracy
- Use placeholder images with correct aspect ratios
- Store content in structured data for easy updates
