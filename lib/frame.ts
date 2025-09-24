// Farcaster Frame utilities for Culinary Clicks

import { FrameContext, FrameAction } from './types'

// Frame metadata generation
export function generateFrameMeta(action?: FrameAction, state?: any) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  const meta: Record<string, string> = {
    'fc:frame': 'vNext',
    'fc:frame:image': `${baseUrl}/api/frame/image${action ? `?action=${action}` : ''}`,
    'fc:frame:post_url': `${baseUrl}/api/frame`,
  }

  // Add action-specific buttons
  switch (action) {
    case 'create_session':
      Object.assign(meta, {
        'fc:frame:button:1': 'Create Session',
        'fc:frame:button:1:action': 'post',
        'fc:frame:input:text': 'Session details...',
      })
      break

    case 'clip_start':
      Object.assign(meta, {
        'fc:frame:button:1': 'Start Clip',
        'fc:frame:button:1:action': 'post',
        'fc:frame:button:2': 'View Clips',
        'fc:frame:button:2:action': 'post',
      })
      break

    case 'clip_end':
      Object.assign(meta, {
        'fc:frame:button:1': 'End Clip',
        'fc:frame:button:1:action': 'post',
        'fc:frame:button:2': 'New Clip',
        'fc:frame:button:2:action': 'post',
      })
      break

    case 'download_recipe':
      Object.assign(meta, {
        'fc:frame:button:1': 'Download Recipe ($0.50)',
        'fc:frame:button:1:action': 'post',
        'fc:frame:button:2': 'View Recipe',
        'fc:frame:button:2:action': 'link',
        'fc:frame:button:2:target': `${baseUrl}/recipe/${state?.recipeId}`,
      })
      break

    case 'view_session_details':
      Object.assign(meta, {
        'fc:frame:button:1': 'Join Session',
        'fc:frame:button:1:action': 'post',
        'fc:frame:button:2': 'View Details',
        'fc:frame:button:2:action': 'link',
        'fc:frame:button:2:target': `${baseUrl}/session/${state?.sessionId}`,
      })
      break

    case 'send_reaction':
      Object.assign(meta, {
        'fc:frame:button:1': '👍',
        'fc:frame:button:1:action': 'post',
        'fc:frame:button:2': '❤️',
        'fc:frame:button:2:action': 'post',
        'fc:frame:button:3': '🔥',
        'fc:frame:button:3:action': 'post',
        'fc:frame:button:4': 'More',
        'fc:frame:button:4:action': 'post',
      })
      break

    default:
      // Default discovery frame
      Object.assign(meta, {
        'fc:frame:button:1': 'Discover Sessions',
        'fc:frame:button:1:action': 'link',
        'fc:frame:button:1:target': `${baseUrl}/discover`,
        'fc:frame:button:2': 'Create Session',
        'fc:frame:button:2:action': 'post',
      })
  }

  // Add state if provided
  if (state) {
    meta['fc:frame:state'] = JSON.stringify(state)
  }

  return meta
}

// Frame action parsing
export function parseFrameAction(buttonIndex: number, inputText?: string): FrameAction | null {
  switch (buttonIndex) {
    case 1:
      if (inputText?.toLowerCase().includes('create') || inputText?.toLowerCase().includes('session')) {
        return 'create_session'
      }
      if (inputText?.toLowerCase().includes('clip') || inputText?.toLowerCase().includes('start')) {
        return 'clip_start'
      }
      if (inputText?.toLowerCase().includes('download') || inputText?.toLowerCase().includes('recipe')) {
        return 'download_recipe'
      }
      if (inputText?.toLowerCase().includes('join')) {
        return 'join_session'
      }
      return 'view_session_details'

    case 2:
      if (inputText?.toLowerCase().includes('clip') || inputText?.toLowerCase().includes('end')) {
        return 'clip_end'
      }
      return 'view_session_details'

    case 3:
      return 'send_reaction'

    case 4:
      return 'send_reaction'

    default:
      return null
  }
}

// Frame response helpers
export function createFrameResponse(meta: Record<string, string>) {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        ${Object.entries(meta).map(([key, value]) =>
          `<meta property="${key}" content="${value}" />`
        ).join('\n        ')}
      </head>
      <body>
        <div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial, sans-serif;">
          <div style="text-align: center;">
            <h1>Culinary Clicks</h1>
            <p>Share, experience, and learn global recipes live.</p>
          </div>
        </div>
      </body>
    </html>
  `

  return new Response(html, {
    headers: { 'Content-Type': 'text/html' },
  })
}

// Frame validation
export function validateFrameData(data: any): boolean {
  return !!(
    data?.untrustedData?.fid &&
    data?.untrustedData?.buttonIndex &&
    data?.untrustedData?.castId?.fid
  )
}

// Frame state management
export function encodeFrameState(state: any): string {
  return Buffer.from(JSON.stringify(state)).toString('base64')
}

export function decodeFrameState(state: string): any {
  try {
    return JSON.parse(Buffer.from(state, 'base64').toString())
  } catch {
    return null
  }
}

// Frame image generation helpers
export function generateFrameImage(action?: FrameAction, data?: any): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  // For now, return a static image URL
  // In production, this would generate dynamic SVG/PNG images
  return `${baseUrl}/api/frame/image?action=${action || 'default'}`
}
