import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import QRCode from 'qrcode';
import { NextResponse as NextResponseClass } from 'next/server';

// POST /api/markets/[id]/activate - Activate a market for voting
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const { votingDuration = 300 } = body; // Default 5 minutes

    // Get market
    const market = await prisma.market.findUnique({
      where: { id },
    });

    if (!market) {
      return NextResponse.json(
        { error: 'Market not found' },
        { status: 404 }
      );
    }

    if (market.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Market is not in pending status' },
        { status: 400 }
      );
    }

    const now = new Date();
    const endTime = new Date(now.getTime() + votingDuration * 1000);

    // Generate QR code URL
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const votingUrl = `${baseUrl}/vote/${market.uniqueUrl}`;
    const qrCodeDataUrl = await QRCode.toDataURL(votingUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#1e293b',
        light: '#ffffff',
      },
    });

    // Activate market
    const updatedMarket = await prisma.market.update({
      where: { id },
      data: {
        status: 'ACTIVE',
        startTime: now,
        endTime: endTime,
        qrCodeUrl: qrCodeDataUrl,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        results: true,
      },
    });

    return NextResponse.json(updatedMarket);
  } catch (error) {
    console.error('Error activating market:', error);
    return NextResponse.json(
      { error: 'Failed to activate market' },
      { status: 500 }
    );
  }
}

// Helper function to generate QR code (can be called separately)
export async function generateQRCode(marketId: string) {
  const market = await prisma.market.findUnique({
    where: { id: marketId },
  });

  if (!market || !market.uniqueUrl) {
    throw new Error('Market not found or missing unique URL');
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const votingUrl = `${baseUrl}/vote/${market.uniqueUrl}`;

  const qrCodeDataUrl = await QRCode.toDataURL(votingUrl, {
    width: 300,
    margin: 2,
    color: {
      dark: '#1e293b',
      light: '#ffffff',
    },
  });

  await prisma.market.update({
    where: { id: marketId },
    data: { qrCodeUrl: qrCodeDataUrl },
  });

  return qrCodeDataUrl;
}
