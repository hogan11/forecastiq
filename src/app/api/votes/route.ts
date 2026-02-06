import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/votes - Submit a vote
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      marketId,
      userId,
      choice,
      confidence,
      rationale,
      isAnonymous = true,
    } = body;

    // Validate market exists and is active
    const market = await prisma.market.findUnique({
      where: { id: marketId },
    });

    if (!market) {
      return NextResponse.json(
        { error: 'Market not found' },
        { status: 404 }
      );
    }

    if (market.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Market is not open for voting' },
        { status: 400 }
      );
    }

    // Check if voting window has expired
    if (market.endTime && new Date() > market.endTime) {
      return NextResponse.json(
        { error: 'Voting window has closed' },
        { status: 400 }
      );
    }

    // Check if user already voted
    const existingVote = await prisma.vote.findFirst({
      where: {
        marketId,
        userId,
      },
    });

    if (existingVote) {
      return NextResponse.json(
        { error: 'User has already voted on this market' },
        { status: 400 }
      );
    }

    // Create vote
    const vote = await prisma.vote.create({
      data: {
        marketId,
        userId,
        choice: choice.toUpperCase(),
        confidence,
        rationale,
        isAnonymous,
      },
    });

    // Update vote counts in results
    await updateMarketResults(marketId);

    return NextResponse.json(vote, { status: 201 });
  } catch (error) {
    console.error('Error submitting vote:', error);
    return NextResponse.json(
      { error: 'Failed to submit vote' },
      { status: 500 }
    );
  }
}

// GET /api/votes - Get votes for a market (admin only)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const marketId = searchParams.get('marketId');
    const userId = searchParams.get('userId');

    if (!marketId && !userId) {
      return NextResponse.json(
        { error: 'Either marketId or userId is required' },
        { status: 400 }
      );
    }

    const where = marketId ? { marketId } : { userId: userId! };

    const votes = await prisma.vote.findMany({
      where,
      include: {
        market: {
          select: {
            id: true,
            title: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(votes);
  } catch (error) {
    console.error('Error fetching votes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch votes' },
      { status: 500 }
    );
  }
}

// Helper function to update market results
async function updateMarketResults(marketId: string) {
  const votes = await prisma.vote.findMany({
    where: { marketId },
  });

  const yesVotes = votes.filter(v => v.choice === 'YES').length;
  const noVotes = votes.filter(v => v.choice === 'NO').length;
  const totalVotes = votes.length;

  const yesPercentage = totalVotes > 0 ? (yesVotes / totalVotes) * 100 : 0;
  const noPercentage = totalVotes > 0 ? (noVotes / totalVotes) * 100 : 0;

  await prisma.marketResult.upsert({
    where: { marketId },
    create: {
      marketId,
      yesVotes,
      noVotes,
      yesPercentage,
      noPercentage,
      totalVotes,
    },
    update: {
      yesVotes,
      noVotes,
      yesPercentage,
      noPercentage,
      totalVotes,
    },
  });
}
