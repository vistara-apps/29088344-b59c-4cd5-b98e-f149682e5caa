import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Generate an image for the create session frame
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'Create New Cooking Session';

  // For now, return a simple SVG image
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#0a0a0a"/>
      <text x="600" y="200" text-anchor="middle" fill="#ff8c00" font-family="Outfit" font-size="48" font-weight="bold">
        Culinary Clicks
      </text>
      <text x="600" y="280" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="24">
        ${title}
      </text>
      <text x="600" y="350" text-anchor="middle" fill="#888888" font-family="Inter" font-size="18">
        Enter your session details below
      </text>
      <rect x="400" y="400" width="400" height="40" fill="#1a1a1a" stroke="#ff8c00" stroke-width="2" rx="8"/>
      <text x="600" y="425" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="16">
        Session Title & Description
      </text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

