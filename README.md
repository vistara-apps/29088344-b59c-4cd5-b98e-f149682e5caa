# Culinary Clicks 🍳

**Share, experience, and learn global recipes live** - A Base MiniApp for culinary discovery built with Next.js and Farcaster Frames.

## 🌟 Overview

Culinary Clicks is an interactive platform where chefs can host live cooking sessions and viewers can participate in real-time. Features include:

- **Live Cooking Sessions** - Host interactive cooking classes
- **Clip Creation** - Save and share key moments from sessions
- **Recipe Cards** - Download premium recipe cards with micro-transactions
- **Global Discovery** - Explore diverse cuisines from around the world
- **Interactive Participation** - Join sessions, ask questions, and engage with chefs

## 🚀 Features

### Core Features
- **Live Stream Clipping** - Mark and save highlight clips from cooking sessions
- **Interactive Virtual Rooms** - Real-time participation and Q&A
- **Downloadable Recipe Cards** - High-quality digital recipes with ingredients and instructions
- **Global Culinary Discovery** - Search and discover sessions by cuisine type

### Technical Features
- **Farcaster Frame Integration** - Seamless social media experience
- **Base Network Micro-transactions** - Low-cost payments for premium content
- **IPFS Storage** - Decentralized storage for recipes and media
- **Real-time Updates** - Live session status and participant management

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Database**: Vercel KV (Redis)
- **Storage**: IPFS via Pinata
- **Payments**: Base Network
- **Social**: Farcaster Frames
- **Deployment**: Vercel

## 📁 Project Structure

```
culinary-clicks/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── frame/               # Farcaster Frame endpoints
│   │   ├── sessions/            # Session management
│   │   ├── clips/               # Clip management
│   │   └── recipes/             # Recipe management
│   ├── discover/                # Discovery page
│   ├── create/                  # Session creation
│   ├── session/[id]/            # Session detail page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   ├── AppShell.tsx             # Main app layout
│   ├── StreamCard.tsx           # Session card component
│   ├── DiscoveryFeed.tsx        # Session discovery
│   └── ...
├── lib/                         # Utility libraries
│   ├── types.ts                 # TypeScript interfaces
│   ├── models.ts                # Data models and validation
│   ├── db.ts                    # Database operations
│   ├── kv.ts                    # Vercel KV client
│   ├── frame.ts                 # Frame utilities
│   ├── errors.ts                # Error handling
│   └── ...
├── API_DOCUMENTATION.md         # API documentation
├── vercel.json                  # Vercel configuration
├── tailwind.config.js           # Tailwind configuration
├── next.config.js               # Next.js configuration
└── package.json                 # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: `hsl(34, 90%, 50%)` - Warm orange for culinary theme
- **Accent**: `hsl(220, 70%, 60%)` - Blue for interactive elements
- **Background**: `hsl(230, 65%, 5%)` - Dark theme
- **Surface**: `hsl(230, 65%, 10%)` - Card backgrounds
- **Text**: `hsl(230, 10%, 95%)` - High contrast text

### Typography
- **Display**: Outfit Bold, 3rem line-height 1.1
- **Heading**: Outfit Semibold, 1.5rem
- **Body**: Inter Normal, 1rem line-height 1.75
- **Caption**: Inter Medium, 0.875rem

### Components
- Responsive 12-column grid system
- Consistent spacing scale (8px increments)
- Smooth animations and transitions
- Accessible design patterns

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Vercel account (for KV and deployment)
- Pinata account (for IPFS storage)
- Base network wallet

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/culinary-clicks.git
   cd culinary-clicks
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file:
   ```env
   # Vercel KV
   KV_URL=your_kv_url
   KV_REST_API_URL=your_kv_rest_api_url
   KV_REST_API_TOKEN=your_kv_token
   KV_REST_API_READ_ONLY_TOKEN=your_readonly_token

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000

   # Pinata (IPFS)
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_API_KEY=your_pinata_secret_key

   # Base Network (for production)
   BASE_RPC_URL=https://mainnet.base.org
   BASE_PRIVATE_KEY=your_private_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📡 API Endpoints

### Frame Integration
- `GET /api/frame` - Main frame metadata
- `POST /api/frame` - Handle frame interactions
- `GET /api/frame/image` - Dynamic frame images

### Sessions
- `GET /api/sessions` - List sessions with filtering
- `POST /api/sessions` - Create new session
- `GET /api/sessions/[id]` - Get session details
- `POST /api/sessions/[id]` - Join/leave session

### Clips & Recipes
- `GET /api/clips` - Get session clips
- `POST /api/clips` - Create new clip
- `GET /api/recipes` - Get session recipe
- `POST /api/recipes` - Create recipe card

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed specifications.

## 🎯 User Flows

### Creator Flow
1. Create session via Frame or web interface
2. Set session details (title, cuisine, time)
3. Start live stream
4. Interact with participants
5. Create and publish recipe card

### Viewer Flow
1. Discover sessions via feed or search
2. Join live session
3. Participate in Q&A and reactions
4. Create clips of favorite moments
5. Purchase and download recipe cards

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks

# Database
npm run db:seed      # Seed database with sample data
npm run db:migrate   # Run database migrations
```

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured for Next.js and React
- **Prettier**: Code formatting (via ESLint)
- **Error Boundaries**: Comprehensive error handling

### Testing

```bash
npm run test         # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## 🚀 Deployment

### Vercel Deployment

1. **Connect to Vercel**
   ```bash
   npx vercel
   ```

2. **Set environment variables** in Vercel dashboard

3. **Deploy**
   ```bash
   npx vercel --prod
   ```

### Environment Variables

Required for production:

- `KV_URL` - Vercel KV URL
- `KV_REST_API_URL` - KV REST API URL
- `KV_REST_API_TOKEN` - KV API token
- `NEXT_PUBLIC_APP_URL` - Production app URL
- `PINATA_API_KEY` - Pinata API key
- `PINATA_SECRET_API_KEY` - Pinata secret key

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Use functional components with hooks
- Implement proper error handling
- Add tests for new features
- Update documentation
- Follow the established design system

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Farcaster** - For the Frame protocol
- **Base** - For low-cost blockchain transactions
- **Vercel** - For hosting and KV storage
- **Pinata** - For IPFS storage
- **Tailwind CSS** - For the styling system

## 📞 Support

For support, email support@culinaryclicks.com or join our Discord community.

---

**Built with ❤️ for food lovers worldwide** 🍳🌍

