import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'Your Amazing Title';
  const style = searchParams.get('style') || 'minimal';

  let backgroundColor = '#ffffff';
  let textColor = '#000000';

  switch (style) {
    case 'gradient':
      backgroundColor = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      textColor = '#ffffff';
      break;
    case 'dark':
      backgroundColor = '#000000';
      textColor = '#00ff00';
      break;
    case 'tech':
      backgroundColor = '#1a1a2e';
      textColor = '#00d9ff';
      break;
    case 'news':
      backgroundColor = '#f8f9fa';
      textColor = '#212529';
      break;
    case 'mood':
      backgroundColor = '#ffe5ec';
      textColor = '#ff6b9d';
      break;
    default:
      backgroundColor = '#ffffff';
      textColor = '#000000';
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: backgroundColor,
          padding: '40px',
        }}
      >
        <div
          style={{
            fontSize: 60,
            fontWeight: 'bold',
            color: textColor,
            textAlign: 'center',
            maxWidth: '90%',
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
