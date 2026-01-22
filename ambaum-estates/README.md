# Ambaum Estates

> **Dutch Standards, Mediterranean Living**

A luxury real estate website for Ambaum Estates, specializing in Costa del Sol properties for international buyers.

## Features

### Public Website
- **Homepage** with hero search, featured properties, value propositions, area guides, and testimonials
- **Property Listings** with advanced filters (type, area, price, bedrooms, features)
- **Property Detail Pages** with image gallery, specifications, features, virtual tours, and inquiry forms
- **Area Guide Pages** for Marbella, Golden Mile, Puerto Banús, Nueva Andalucía, and more
- **Blog/Journal** for market reports and lifestyle content
- **Contact Page** with multi-option inquiry form
- **Multi-language Support** (English, Dutch, German, Spanish)

### Admin Dashboard (Coming Soon)
- Property CRUD with media management
- Bulk property import from folder structure
- AI-powered brochure classification
- Inquiry management and CRM integration
- Analytics dashboard
- Content management

### Integrations
- **Webhooks** for n8n and Zapier automation
- **CRM Ready** - HubSpot, Pipedrive, Salesforce adapters
- **Email Marketing** - Mailchimp/SendGrid integration
- **Google Services** - Maps, Analytics, Tag Manager
- **WhatsApp Business** integration

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Forms**: React Hook Form + Zod validation
- **State**: Zustand + React Query
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/ambaum-estates.git
cd ambaum-estates

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your values
# At minimum, set DATABASE_URL

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database (optional)
npx prisma db seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
ambaum-estates/
├── prisma/
│   └── schema.prisma      # Database schema
├── public/
│   ├── images/            # Static images
│   └── fonts/             # Custom fonts
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── api/           # API routes
│   │   ├── properties/    # Property listings
│   │   ├── property/      # Property detail
│   │   ├── contact/       # Contact page
│   │   └── ...
│   ├── components/
│   │   ├── ui/            # Base UI components
│   │   ├── layout/        # Header, Footer, Navigation
│   │   ├── shared/        # Reusable components
│   │   ├── property/      # Property-specific components
│   │   └── forms/         # Form components
│   ├── lib/
│   │   ├── db/            # Database utilities
│   │   ├── utils/         # Helper functions
│   │   ├── hooks/         # Custom React hooks
│   │   └── services/      # API services
│   ├── types/             # TypeScript definitions
│   └── styles/            # Additional styles
├── .env.example           # Environment variables template
├── tailwind.config.ts     # Tailwind configuration
└── next.config.ts         # Next.js configuration
```

## Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Navy | `#1e3a5f` | Primary brand color |
| Gold | `#c9a227` | Accent, CTAs |
| Sand | `#f5f1eb` | Background |
| Cream | `#faf8f5` | Light background |
| Charcoal | `#2d3436` | Primary text |
| Slate | `#636e72` | Secondary text |

### Typography

- **Display**: Playfair Display (serif) - Headings
- **Body**: Inter (sans-serif) - Body text
- **Accent**: Montserrat (sans-serif) - Navigation, buttons

## API Routes

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | List properties |
| GET | `/api/properties/[slug]` | Get property |
| POST | `/api/inquiries` | Submit inquiry |
| POST | `/api/newsletter` | Subscribe newsletter |

### Webhooks

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/webhooks` | Receive external webhooks |
| GET | `/api/webhooks` | List registered webhooks |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```bash
docker build -t ambaum-estates .
docker run -p 3000:3000 ambaum-estates
```

## Environment Variables

See `.env.example` for all available options. Required variables:

- `DATABASE_URL` - PostgreSQL connection string
- `NEXT_PUBLIC_SITE_URL` - Production URL
- `NEXTAUTH_SECRET` - Random secret for auth

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - All rights reserved.

---

Built with care for Ambaum Estates
