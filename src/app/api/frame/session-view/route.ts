import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Generate an image for the session view frame
  const { searchParams } = new URL(request.url);
  const sessionTitle = searchParams.get('title') || 'Live Cooking Session';
  const viewers = searchParams.get('viewers') || '45';

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#0a0a0a"/>
      <text x="600" y="150" text-anchor="middle" fill="#ff8c00" font-family="Outfit" font-size="42" font-weight="bold">
        🍳 LIVE SESSION
      </text>
      <text x="600" y="220" text-anchor="middle" fill="#ffffff" font-family="Outfit" font-size="32" font-weight="600">
        ${sessionTitle}
      </text>
      <text x="600" y="270" text-anchor="middle" fill="#888888" font-family="Inter" font-size="20">
        ${viewers} viewers watching
      </text>

      <!-- Live indicator -->
      <circle cx="200" cy="350" r="12" fill="#ff0000"/>
      <text x="225" y="360" fill="#ffffff" font-family="Inter" font-size="16" font-weight="600">
        LIVE
      </text>

      <!-- Action buttons -->
      <rect x="150" y="400" width="200" height="50" fill="#ff8c00" rx="25"/>
      <text x="250" y="430" text-anchor="middle" fill="#000000" font-family="Inter" font-size="16" font-weight="600">
        🎬 Clip Start
      </text>

      <rect x="400" y="400" width="200" height="50" fill="#1a1a1a" stroke="#ff8c00" stroke-width="2" rx="25"/>
      <text x="500" y="430" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="16" font-weight="600">
        ❤️ Send Reaction
      </text>

      <rect x="650" y="400" width="200" height="50" fill="#1a1a1a" stroke="#ff8c00" stroke-width="2" rx="25"/>
      <text x="750" y="430" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="16" font-weight="600">
        📄 Download Recipe
      </text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

