# Culinary Clicks 🍳

**Share, experience, and learn global recipes live.**

A Base MiniApp for creators to host live cooking sessions, enabling viewers to interact, clip highlights, and download recipes, fostering global culinary discovery.

## 🌟 Features

### Core Features
- **Live Stream Clipping**: Mark and save short highlight clips from cooking sessions
- **Interactive Virtual Cooking Rooms**: Real-time viewer participation and interaction
- **Downloadable Recipe Cards**: High-quality digital recipes with ingredients and instructions
- **Global Culinary Discovery**: Explore diverse cuisines and cooking techniques worldwide

### Technical Features
- **Farcaster Frames Integration**: Seamless social media integration
- **Base Network Micro-transactions**: Low-cost payments for premium content
- **IPFS Storage**: Decentralized storage for recipe cards and media
- **Real-time Session Management**: Live session state and participant tracking

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Vercel account (for deployment)
- Farcaster account (for testing frames)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd culinary-clicks
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Farcaster Frame Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Vercel KV Database (for production)
KV_URL=redis://localhost:6379
KV_REST_API_URL=your_kv_rest_api_url
KV_REST_API_TOKEN=your_kv_rest_api_token

# Pinata IPFS (for media storage)
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_API_KEY=your_pinata_secret_api_key

# Base Network
BASE_RPC_URL=https://mainnet.base.org
BASE_CHAIN_ID=8453
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: Vercel KV (Redis)
- **Storage**: Pinata IPFS
- **Blockchain**: Base Network
- **Social**: Farcaster Frames
- **Deployment**: Vercel

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/frame/         # Farcaster Frame API routes
│   ├── globals.css        # Global styles with design tokens
│   ├── layout.tsx         # Root layout with FrameProvider
│   └── page.tsx           # Main discovery page
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── StreamCard.tsx    # Session card component
├── lib/                  # Utility functions
│   ├── db/              # Database operations
│   └── utils.ts         # General utilities
└── types/               # TypeScript type definitions
```

### Data Model
- **User**: Farcaster user profiles and bookmarks
- **Session**: Live cooking sessions with metadata
- **Clip**: Short video clips from sessions
- **RecipeCard**: Downloadable recipe content

## 🎨 Design System

### Colors
- **Primary**: Orange (#ff8c00) - Culinary warmth
- **Accent**: Blue (#0066cc) - Trust and technology
- **Background**: Dark (#0a0a0a) - Modern dark theme
- **Surface**: Dark gray (#1a1a1a) - Card backgrounds
- **Text**: Light gray (#f5f5f5) - High contrast readability

### Typography
- **Display**: Outfit Bold - Headlines and branding
- **Heading**: Outfit Semibold - Section headers
- **Body**: Inter Regular - Main content
- **Caption**: Inter Medium - Metadata and labels

### Components
- **AppShell**: Main application layout
- **StreamCard**: Session display cards
- **ClipButton**: Video clipping controls
- **RecipeCardDisplay**: Recipe viewing/downloading
- **ParticipantAvatar**: User avatars in sessions
- **InteractiveToolbar**: Chat and reaction controls

## 🔧 API Endpoints

### Frame Actions
- `POST /api/frame` - Main frame interaction handler
- `GET /api/frame/create-session` - Create session frame image
- `GET /api/frame/session-view` - Session view frame image
- `GET /api/frame/recipe-view` - Recipe view frame image

### Frame Actions
1. **create_session**: Initiate new cooking session
2. **clip_start**: Mark beginning of video clip
3. **clip_end**: Mark end of video clip
4. **download_recipe**: Purchase and download recipe
5. **view_session_details**: Navigate to session details
6. **send_reaction**: Send emoji reactions

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Setup
Ensure these environment variables are set in production:
- `KV_REST_API_URL` - Vercel KV REST API URL
- `KV_REST_API_TOKEN` - Vercel KV REST API Token
- `PINATA_API_KEY` - Pinata API key
- `PINATA_SECRET_API_KEY` - Pinata secret key
- `NEXT_PUBLIC_BASE_URL` - Your deployment URL

## 🧪 Testing

### Local Development
```bash
npm run dev
```

### Frame Testing
Use the Farcaster Frame Validator or test in the Farcaster app.

### Base Network Testing
Test micro-transactions on Base Sepolia testnet before mainnet deployment.

## 📚 Documentation

### User Flows
1. **Creator Session Hosting**:
   - Create session via frame action
   - Set session details and cuisine type
   - Start live stream
   - Mark clips during session
   - Generate and publish recipe card

2. **Viewer Interaction**:
   - Browse available sessions
   - Join live sessions
   - Send reactions and messages
   - Clip favorite moments
   - Purchase and download recipes

### Business Model
- **Micro-transactions**: $0.50 - $2.00 for premium recipe cards
- **Subscription**: Unlimited features for creators
- **Token-gated**: Special events access

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Components from [shadcn/ui](https://ui.shadcn.com)
- Farcaster integration via [Frame SDK](https://docs.farcaster.xyz)
- Base Network for micro-transactions
- Vercel for hosting and KV storage

