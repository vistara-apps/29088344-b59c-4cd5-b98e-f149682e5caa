import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Generate an image for the recipe view frame
  const { searchParams } = new URL(request.url);
  const recipeTitle = searchParams.get('title') || 'Authentic Italian Pasta';
  const price = searchParams.get('price') || '0.50';

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#0a0a0a"/>
      <text x="600" y="120" text-anchor="middle" fill="#ff8c00" font-family="Outfit" font-size="36" font-weight="bold">
        📖 Recipe Card
      </text>
      <text x="600" y="180" text-anchor="middle" fill="#ffffff" font-family="Outfit" font-size="28" font-weight="600">
        ${recipeTitle}
      </text>

      <!-- Recipe preview -->
      <rect x="200" y="220" width="800" height="300" fill="#1a1a1a" stroke="#ff8c00" stroke-width="3" rx="16"/>
      <text x="600" y="270" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="18">
        Ingredients:
      </text>
      <text x="600" y="300" text-anchor="middle" fill="#cccccc" font-family="Inter" font-size="16">
        • 400g pasta • 2 tbsp olive oil • 3 garlic cloves
      </text>
      <text x="600" y="330" text-anchor="middle" fill="#cccccc" font-family="Inter" font-size="16">
        • Fresh basil • Parmesan cheese • Salt & pepper
      </text>

      <text x="600" y="370" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="18">
        Instructions:
      </text>
      <text x="600" y="400" text-anchor="middle" fill="#cccccc" font-family="Inter" font-size="16">
        1. Boil pasta in salted water • 2. Sauté garlic in olive oil
      </text>
      <text x="600" y="430" text-anchor="middle" fill="#cccccc" font-family="Inter" font-size="16">
        3. Toss with pasta • 4. Add basil and cheese
      </text>

      <!-- Price and download -->
      <rect x="450" y="480" width="300" height="60" fill="#ff8c00" rx="30"/>
      <text x="600" y="505" text-anchor="middle" fill="#000000" font-family="Inter" font-size="18" font-weight="600">
        💰 ${price} ETH - Download Recipe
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

