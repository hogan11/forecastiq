'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { VotingInterface } from '@/components/markets/VotingInterface';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { QRCodeDisplay } from '@/components/markets/QRCodeDisplay';

interface Market {
  id: string;
  title: string;
  description: string | null;
  ttiMetric: string;
  targetThreshold: string;
  targetValue: number;
  status: string;
  startTime: string | null;
  endTime: string | null;
  votingDuration: number;
  qrCodeUrl: string | null;
  results: {
    yesPercentage: number;
    noPercentage: number;
    totalVotes: number;
  } | null;
}

export default function VotePage() {
  const params = useParams();
  const uniqueUrl = params.uniqueUrl as string;
  const [market, setMarket] = useState<Market | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        const response = await fetch(`/api/markets?uniqueUrl=${uniqueUrl}`);
        if (!response.ok) {
          throw new Error('Market not found');
        }
        const data = await response.json();
        setMarket(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load market');
      } finally {
        setLoading(false);
      }
    };

    fetchMarket();
  }, [uniqueUrl]);

  const handleVote = async (choice: 'yes' | 'no', rationale?: string) => {
    if (!market) return;

    try {
      const response = await fetch('/api/votes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          marketId: market.id,
          userId: 'anonymous', // In production, get from session
          choice,
          rationale,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit vote');
      }

      setHasVoted(true);
      // Refresh market data to show updated results
      const updatedResponse = await fetch(`/api/markets/${market.id}`);
      const updatedData = await updatedResponse.json();
      setMarket(updatedData);
    } catch (err) {
      console.error('Vote error:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading market...</p>
        </div>
      </div>
    );
  }

  if (error || !market) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <div className="text-red-600 text-xl mb-4">❌</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Market Not Found</h2>
          <p className="text-gray-600">
            {error || 'This market may have expired or the link is invalid.'}
          </p>
        </Card>
      </div>
    );
  }

  if (market.status === 'PENDING') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <div className="text-yellow-600 text-xl mb-4">⏳</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Market Not Yet Open</h2>
          <p className="text-gray-600">
            This market will open when the meeting owner activates it.
          </p>
          <div className="mt-4">
            <Badge variant="warning">Waiting for activation</Badge>
          </div>
        </Card>
      </div>
    );
  }

  if (market.status === 'CLOSED' || market.status === 'SETTLED') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <div className="text-gray-600 text-xl mb-4">🔒</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Voting Closed</h2>
          <p className="text-gray-600">
            This market is no longer accepting votes.
          </p>
          {market.results && (
            <div className="mt-6 text-left">
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">YES</span>
                  <span className="font-bold text-green-600">{market.results.yesPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${market.results.yesPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">NO</span>
                  <span className="font-bold text-red-600">{market.results.noPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${market.results.noPercentage}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-4 text-center">
                  {market.results.totalVotes} votes cast
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    );
  }

  // Calculate time remaining
  const endTime = market.endTime ? new Date(market.endTime).getTime() : Date.now() + market.votingDuration * 1000;
  const timeRemaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="font-bold text-xl text-gray-900">ForecastIQ</span>
          </div>
          <Badge variant="info">Vote</Badge>
        </div>
      </header>

      <main className="max-w-2xl mx-auto py-8 px-6">
        {/* Market Info */}
        <Card className="mb-6">
          <CardHeader
            title={market.title}
            subtitle={`Target: ${market.targetThreshold} ${market.targetValue}`}
          />
          {market.description && (
            <p className="text-gray-600 mt-2">{market.description}</p>
          )}
        </Card>

        {/* Live Results (if voting is open and results exist) */}
        {market.results && market.results.totalVotes > 0 && !hasVoted && (
          <Card className="mb-6">
            <CardHeader title="Live Results" subtitle={`${market.results.totalVotes} votes cast`} />
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">YES</span>
                  <span className="text-green-600 font-bold">{market.results.yesPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all"
                    style={{ width: `${market.results.yesPercentage}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">NO</span>
                  <span className="text-red-600 font-bold">{market.results.noPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-red-500 h-3 rounded-full transition-all"
                    style={{ width: `${market.results.noPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Voting Interface */}
        {hasVoted ? (
          <Card className="text-center py-12">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Vote Submitted</h2>
            <p className="text-gray-600">
              Thank you for voting! Your response is completely anonymous.
            </p>
          </Card>
        ) : (
          <VotingInterface
            marketId={market.id}
            question={market.title}
            description={market.description || undefined}
            duration={timeRemaining}
            onSubmit={handleVote}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        <p>🔒 Your vote is anonymous • Powered by ForecastIQ</p>
      </footer>
    </div>
  );
}
