import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { v4 as uuidv4 } from 'uuid';

// GET /api/markets - List all markets
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const limit = searchParams.get('limit');

    const where = status ? { status: status as any } : {};

    const markets = await prisma.market.findMany({
      where,
      take: limit ? parseInt(limit) : undefined,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        results: true,
        _count: {
          select: {
            votes: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(markets);
  } catch (error) {
    console.error('Error fetching markets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch markets' },
      { status: 500 }
    );
  }
}

// POST /api/markets - Create a new market
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      title,
      description,
      ttiMetric,
      targetThreshold,
      targetValue,
      scheduledStart,
      votingDuration = 300,
      createdById,
    } = body;

    // Generate unique URL for the market
    const uniqueUrl = uuidv4().substring(0, 8);

    const market = await prisma.market.create({
      data: {
        title,
        description,
        ttiMetric,
        targetThreshold,
        targetValue: parseFloat(targetValue),
        scheduledStart: scheduledStart ? new Date(scheduledStart) : null,
        votingDuration,
        createdById,
        uniqueUrl,
        status: 'PENDING',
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

    return NextResponse.json(market, { status: 201 });
  } catch (error) {
    console.error('Error creating market:', error);
    return NextResponse.json(
      { error: 'Failed to create market' },
      { status: 500 }
    );
  }
}
