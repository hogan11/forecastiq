import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/reputation - Get user reputation
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    if (!userId) {
      // Return all user reputations (leaderboard)
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          reputationScore: true,
          accuracyScore: true,
          totalPredictions: true,
          correctPredictions: true,
        },
        orderBy: {
          reputationScore: 'desc',
        },
      });

      return NextResponse.json(users);
    }

    // Return single user reputation
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        reputationScore: true,
        accuracyScore: true,
        totalPredictions: true,
        correctPredictions: true,
        votes: {
          include: {
            market: {
              select: {
                id: true,
                title: true,
                results: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 20,
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching reputation:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reputation' },
      { status: 500 }
    );
  }
}

// Update user reputation when a market settles
export async function updateReputation(marketId: string) {
  try {
    const market = await prisma.market.findUnique({
      where: { id: marketId },
      include: {
        votes: {
          include: {
            user: true,
          },
        },
        results: true,
      },
    });

    if (!market || !market.results) {
      throw new Error('Market or results not found');
    }

    const winningChoice = market.results.finalOutcome;

    // Update each user's reputation
    for (const vote of market.votes) {
      const isCorrect = vote.choice === winningChoice;
      
      // Calculate accuracy score (0-100)
      const accuracyChange = isCorrect ? 10 : -5;
      
      // Update user's stats
      await prisma.user.update({
        where: { id: vote.userId },
        data: {
          totalPredictions: { increment: 1 },
          correctPredictions: isCorrect ? { increment: 1 } : undefined,
          accuracyScore: {
            set: 0, // Will be recalculated below
          },
        },
      });

      // Get updated user stats
      const user = await prisma.user.findUnique({
        where: { id: vote.userId },
        select: {
          totalPredictions: true,
          correctPredictions: true,
        },
      });

      if (user) {
        const newAccuracy = (user.correctPredictions / user.totalPredictions) * 100;
        
        // Update reputation and accuracy
        await prisma.user.update({
          where: { id: vote.userId },
          data: {
            accuracyScore: newAccuracy,
            reputationScore: {
              increment: isCorrect ? 5 : -2,
            },
          },
        });
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Error updating reputation:', error);
    throw error;
  }
}
