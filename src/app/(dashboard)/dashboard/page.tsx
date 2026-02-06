'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

// Mock data for development
const upcomingMarkets = [
  {
    id: '1',
    title: 'Will Q1 Revenue exceed $5.5M?',
    metric: 'Revenue Growth',
    scheduledTime: new Date(Date.now() + 3600000), // 1 hour from now
    duration: 300, // 5 minutes
  },
  {
    id: '2',
    title: 'Will NPS score exceed 65?',
    metric: 'Customer Satisfaction',
    scheduledTime: new Date(Date.now() + 7200000), // 2 hours from now
    duration: 180, // 3 minutes
  },
];

const recentResults = [
  {
    id: '1',
    title: 'Will new product launch by Feb 15?',
    prediction: 72,
    actual: 'NO',
    accuracy: 72,
    date: '2026-02-01',
  },
  {
    id: '2',
    title: 'Will customer churn stay below 3%?',
    prediction: 88,
    actual: 'YES',
    accuracy: 88,
    date: '2026-01-28',
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's your overview.</p>
          </div>
          <Button>
            + New Market
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="text-center">
            <div className="text-3xl font-bold text-blue-600">82%</div>
            <div className="text-sm text-gray-600">Accuracy Score</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-green-600">95</div>
            <div className="text-sm text-gray-600">Reputation</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-purple-600">12</div>
            <div className="text-sm text-gray-600">Markets Created</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-orange-600">3</div>
            <div className="text-sm text-gray-600">A3 Reports</div>
          </Card>
        </div>

        {/* Upcoming Markets */}
        <Card>
          <CardHeader 
            title="Upcoming Markets" 
            subtitle="Markets scheduled for upcoming meetings"
            action={<Button variant="ghost" size="sm">View All</Button>}
          />
          <div className="space-y-4">
            {upcomingMarkets.map((market) => (
              <div 
                key={market.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{market.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="info" size="sm">{market.metric}</Badge>
                    <span className="text-sm text-gray-500">
                      in {Math.round((market.scheduledTime.getTime() - Date.now()) / 60000)} min
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="warning">{market.duration / 60} min</Badge>
                  <Button size="sm">Activate</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Results */}
        <Card>
          <CardHeader 
            title="Recent Results" 
            subtitle="Outcomes from recent markets"
            action={<Button variant="ghost" size="sm">View All</Button>}
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b">
                  <th className="pb-3 font-medium">Market</th>
                  <th className="pb-3 font-medium">Prediction</th>
                  <th className="pb-3 font-medium">Actual</th>
                  <th className="pb-3 font-medium">Accuracy</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentResults.map((result) => (
                  <tr key={result.id} className="text-sm">
                    <td className="py-3 text-gray-900">{result.title}</td>
                    <td className="py-3 text-gray-600">{result.prediction}% Yes</td>
                    <td className="py-3">
                      <Badge variant={result.actual === 'YES' ? 'success' : 'error'}>
                        {result.actual}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <span className={result.accuracy >= 80 ? 'text-green-600' : result.accuracy >= 60 ? 'text-yellow-600' : 'text-red-600'}>
                        {result.accuracy}%
                      </span>
                    </td>
                    <td className="py-3 text-gray-500">{result.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card hover className="cursor-pointer">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-semibold text-gray-900">View Bowling Charts</h3>
              <p className="text-sm text-gray-600 mt-1">Track prediction accuracy trends</p>
            </div>
          </Card>
          <Card hover className="cursor-pointer">
            <div className="text-center">
              <div className="text-4xl mb-2">📋</div>
              <h3 className="font-semibold text-gray-900">A3 Reports</h3>
              <p className="text-sm text-gray-600 mt-1">Review problem-solving reports</p>
            </div>
          </Card>
          <Card hover className="cursor-pointer">
            <div className="text-center">
              <div className="text-4xl mb-2">⚙️</div>
              <h3 className="font-semibold text-gray-900">Settings</h3>
              <p className="text-sm text-gray-600 mt-1">Configure integrations & preferences</p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
