import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import QRCode from 'qrcode';

// GET /api/markets/[id] - Get a single market
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const market = await prisma.market.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        results: true,
        votes: {
          select: {
            id: true,
            choice: true,
            createdAt: true,
          },
        },
        _count: {
          select: {
            votes: true,
          },
        },
      },
    });

    if (!market) {
      return NextResponse.json(
        { error: 'Market not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(market);
  } catch (error) {
    console.error('Error fetching market:', error);
    return NextResponse.json(
      { error: 'Failed to fetch market' },
      { status: 500 }
    );
  }
}

// PUT /api/markets/[id] - Update a market
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const {
      title,
      description,
      ttiMetric,
      targetThreshold,
      targetValue,
      status,
      scheduledStart,
      startTime,
      endTime,
      votingDuration,
    } = body;

    const market = await prisma.market.update({
      where: { id },
      data: {
        title,
        description,
        ttiMetric,
        targetThreshold,
        targetValue: targetValue ? parseFloat(targetValue) : undefined,
        status,
        scheduledStart: scheduledStart ? new Date(scheduledStart) : undefined,
        startTime: startTime ? new Date(startTime) : undefined,
        endTime: endTime ? new Date(endTime) : undefined,
        votingDuration,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
      },
    });

    return NextResponse.json(market);
  } catch (error) {
    console.error('Error updating market:', error);
    return NextResponse.json(
      { error: 'Failed to update market' },
      { status: 500 }
    );
  }
}

// DELETE /api/markets/[id] - Delete a market
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.market.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting market:', error);
    return NextResponse.json(
      { error: 'Failed to delete market' },
      { status: 500 }
    );
  }
}
