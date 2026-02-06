import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/a3 - List A3 reports
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const marketId = searchParams.get('marketId');

    const where = {
      ...(status && { status: status as any }),
      ...(marketId && { marketId }),
    };

    const reports = await prisma.a3Report.findMany({
      where,
      include: {
        market: {
          select: {
            id: true,
            title: true,
            ttiMetric: true,
            targetValue: true,
            results: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        countermeasures: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Error fetching A3 reports:', error);
    return NextResponse.json(
      { error: 'Failed to fetch A3 reports' },
      { status: 500 }
    );
  }
}

// POST /api/a3 - Create a new A3 report
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      marketId,
      createdById,
      problemStatement,
      background,
      currentState,
      targetCondition,
      rootCauseAnalysis,
      countermeasures = [],
      plan,
      followUpDate,
    } = body;

    const report = await prisma.a3Report.create({
      data: {
        marketId,
        createdById,
        problemStatement,
        background,
        currentState,
        targetCondition,
        rootCauseAnalysis,
        plan,
        followUpDate: followUpDate ? new Date(followUpDate) : null,
        status: 'DRAFT',
        countermeasures: {
          create: countermeasures.map((c: any) => ({
            description: c.description,
            owner: c.owner,
            dueDate: c.dueDate ? new Date(c.dueDate) : null,
            status: 'PENDING',
          })),
        },
      },
      include: {
        market: {
          select: {
            id: true,
            title: true,
            ttiMetric: true,
            targetValue: true,
            results: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        countermeasures: true,
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch (error) {
    console.error('Error creating A3 report:', error);
    return NextResponse.json(
      { error: 'Failed to create A3 report' },
      { status: 500 }
    );
  }
}

// Auto-generate A3 report when prediction misses target
export async function createAutoA3(marketId: string, createdById: string) {
  try {
    const market = await prisma.market.findUnique({
      where: { id: marketId },
      include: {
        results: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!market || !market.results) {
      throw new Error('Market or results not found');
    }

    const predictionPercentage = market.results.yesPercentage;
    const actualOutcome = market.results.finalOutcome;
    const accuracyScore = Math.round(predictionPercentage);

    // Calculate deviation
    const deviation = actualOutcome === 'NO' 
      ? predictionPercentage 
      : 100 - predictionPercentage;

    const problemStatement = `Prediction for "${market.title}" missed target by ${deviation.toFixed(1)}%`;

    const background = `
      Prediction made during monthly review with ${predictionPercentage.toFixed(1)}% confidence.
      Team expected: ${actualOutcome === 'YES' ? 'positive outcome' : 'negative outcome'}
      Actual result was: ${actualOutcome}
    `.trim();

    const currentState = `
      Target: ${market.targetThreshold} ${market.targetValue}
      Market prediction: ${predictionPercentage.toFixed(1)}% confidence
      Actual outcome: ${actualOutcome}
      Accuracy score: ${accuracyScore}/100
    `.trim();

    const report = await prisma.a3Report.create({
      data: {
        marketId,
        createdById: market.createdById,
        problemStatement,
        background,
        currentState,
        targetCondition: 'Improve prediction accuracy to >85% in next cycle',
        status: 'DRAFT',
      },
      include: {
        market: {
          select: {
            id: true,
            title: true,
            ttiMetric: true,
            targetValue: true,
            results: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        countermeasures: true,
      },
    });

    return report;
  } catch (error) {
    console.error('Error auto-generating A3 report:', error);
    throw error;
  }
}
