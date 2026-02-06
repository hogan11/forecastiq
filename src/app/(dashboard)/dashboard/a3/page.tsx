'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface A3Report {
  id: string;
  problemStatement: string;
  status: string;
  createdAt: string;
  market: {
    title: string;
    ttiMetric: string;
    targetValue: number;
  };
  createdBy: {
    name: string;
  };
  countermeasures: any[];
}

export default function A3ReportsPage() {
  const [reports, setReports] = useState<A3Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const url = filter === 'all' 
          ? '/api/a3' 
          : `/api/a3?status=${filter}`;
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setReports(data);
        }
      } catch (error) {
        console.error('Error fetching A3 reports:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [filter]);

  const statusColors: Record<string, 'default' | 'warning' | 'info' | 'success'> = {
    DRAFT: 'default',
    IN_PROGRESS: 'warning',
    COMPLETED: 'success',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">A3 Reports</h1>
            <p className="text-gray-600 mt-1">
              Problem-solving reports auto-generated from missed predictions
            </p>
          </div>
          <Button>
            + New A3 Report
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {['all', 'DRAFT', 'IN_PROGRESS', 'COMPLETED'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${filter === status 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {status === 'all' ? 'All' : status.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Reports List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No A3 Reports Yet</h3>
            <p className="text-gray-600">
              A3 reports are automatically generated when predictions miss their targets.
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {reports.map((report) => (
              <Card key={report.id} hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant={statusColors[report.status] || 'default'}>
                        {report.status.replace('_', ' ')}
                      </Badge>
                      <Badge variant="info" size="sm">
                        {report.market.ttiMetric}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {report.problemStatement}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {report.market.title} • Created by {report.createdBy.name}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">
                        {report.countermeasures.filter((c: any) => c.status === 'COMPLETED').length}
                        /{report.countermeasures.length} actions complete
                      </span>
                      <span className="text-gray-500">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Report
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Info Card */}
        <Card className="bg-blue-50 border-blue-100">
          <div className="flex gap-4">
            <div className="text-3xl">💡</div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">
                What is an A3 Report?
              </h4>
              <p className="text-sm text-blue-700">
                A3 reports are a Lean management tool for structured problem-solving. 
                They're auto-generated when predictions miss their targets by more than 10%, 
                helping teams analyze root causes and define countermeasure actions.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
