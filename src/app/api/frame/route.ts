import { NextRequest, NextResponse } from 'next/server';
import { FrameRequest, getFrameMessage } from '@farcaster/frame-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const frameRequest: FrameRequest = body;

    // Validate the frame message
    const { isValid, message } = await getFrameMessage(frameRequest);

    if (!isValid || !message) {
      return NextResponse.json({ error: 'Invalid frame message' }, { status: 400 });
    }

    // Extract action from the frame data
    const action = frameRequest.untrustedData.buttonIndex;
    const inputText = frameRequest.untrustedData.inputText;

    // Handle different actions
    switch (action) {
      case 1: // Create Session
        return handleCreateSession(message);
      case 2: // Join Session
        return handleJoinSession(message);
      case 3: // View Recipe
        return handleViewRecipe(message);
      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Frame API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

function handleCreateSession(message: any) {
  // Return frame for creating a new session
  return NextResponse.json({
    frames: [
      {
        version: 'vNext',
        image: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/create-session`,
        buttons: [
          {
            label: 'Enter Session Details',
            action: 'post',
          },
        ],
        input: {
          text: 'Session title and description',
        },
      },
    ],
  });
}

function handleJoinSession(message: any) {
  // Return frame for joining a session
  return NextResponse.json({
    frames: [
      {
        version: 'vNext',
        image: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/session-view`,
        buttons: [
          {
            label: 'Clip Start',
            action: 'post',
          },
          {
            label: 'Send Reaction',
            action: 'post',
          },
          {
            label: 'Download Recipe',
            action: 'post',
          },
        ],
      },
    ],
  });
}

function handleViewRecipe(message: any) {
  // Return frame for viewing recipe
  return NextResponse.json({
    frames: [
      {
        version: 'vNext',
        image: `${process.env.NEXT_PUBLIC_BASE_URL}/api/frame/recipe-view`,
        buttons: [
          {
            label: 'Download Recipe',
            action: 'post',
          },
          {
            label: 'Back to Sessions',
            action: 'post',
          },
        ],
      },
    ],
  });
}

