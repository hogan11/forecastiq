'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  reputationScore: number;
  accuracyScore: number;
  totalPredictions: number;
  correctPredictions: number;
}

export default function ReputationPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReputation = async () => {
      try {
        const response = await fetch('/api/reputation');
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        }
      } catch (error) {
        console.error('Error fetching reputation:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReputation();
  }, []);

  const getRankBadge = (index: number) => {
    if (index === 0) return { emoji: '🥇', label: 'Oracle', color: 'text-yellow-600' };
    if (index === 1) return { emoji: '🥈', label: 'Expert', color: 'text-gray-500' };
    if (index === 2) return { emoji: '🥉', label: 'Skilled', color: 'text-orange-600' };
    return { emoji: `${index + 1}`, label: '', color: '' };
  };

  const getAccuracyColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const currentUser = users[0]; // Demo: first user is current user

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reputation & Accuracy</h1>
          <p className="text-gray-600 mt-1">
            Track forecasting accuracy and team calibration over time
          </p>
        </div>

        {/* Current User Stats */}
        {currentUser && (
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Your Reputation</p>
                <h2 className="text-3xl font-bold mt-1">{currentUser.name}</h2>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{currentUser.reputationScore}</div>
                <div className="text-blue-100">reputation points</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-blue-400">
              <div className="text-center">
                <div className="text-2xl font-bold">{currentUser.accuracyScore.toFixed(0)}%</div>
                <div className="text-blue-100 text-sm">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{currentUser.totalPredictions}</div>
                <div className="text-blue-100 text-sm">Predictions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{currentUser.correctPredictions}</div>
                <div className="text-blue-100 text-sm">Correct</div>
              </div>
            </div>
          </Card>
        )}

        {/* Leaderboard */}
        <Card>
          <CardHeader 
            title="Team Leaderboard" 
            subtitle="Ranked by reputation score"
          />
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {users.map((user, index) => {
                const rank = getRankBadge(index);
                return (
                  <div 
                    key={user.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`text-xl font-bold w-8 ${rank.color}`}>
                        {rank.emoji}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {user.name}
                          {user.id === currentUser?.id && (
                            <Badge variant="info" size="sm" className="ml-2">You</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{user.role.replace('_', ' ')}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className={`font-bold ${getAccuracyColor(user.accuracyScore)}`}>
                          {user.accuracyScore.toFixed(1)}%
                        </div>
                        <div className="text-xs text-gray-500">accuracy</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">{user.reputationScore}</div>
                        <div className="text-xs text-gray-500">points</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Info Card */}
        <Card className="bg-gray-50 border-gray-100">
          <div className="flex gap-4">
            <div className="text-3xl">📊</div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">
                How Reputation Works
              </h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• +5 reputation points for each correct prediction</p>
                <p>• -2 reputation points for each incorrect prediction</p>
                <p>• Accuracy score = (correct predictions / total predictions) × 100</p>
                <p>• Reputation reflects your forecasting track record over time</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
