'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface MarketFormData {
  title: string;
  description: string;
  ttiMetric: string;
  targetThreshold: string;
  targetValue: string;
  scheduledStart: string;
  votingDuration: number;
}

const ttiMetrics = [
  { value: 'revenue', label: 'Revenue Growth', example: 'Will Q1 Revenue exceed $5.5M?' },
  { value: 'nps', label: 'Customer Satisfaction (NPS)', example: 'Will NPS score exceed 65?' },
  { value: 'churn', label: 'Customer Churn', example: 'Will churn stay below 3%?' },
  { value: 'launch', label: 'Product Launch', example: 'Will new product launch by Mar 15?' },
  { value: 'market_share', label: 'Market Share', example: 'Will market share reach 12%?' },
  { value: 'efficiency', label: 'Operational Efficiency', example: 'Will cash conversion improve by 5 days?' },
];

export default function CreateMarketPage() {
  const [formData, setFormData] = useState<MarketFormData>({
    title: '',
    description: '',
    ttiMetric: '',
    targetThreshold: '',
    targetValue: '',
    scheduledStart: '',
    votingDuration: 300,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/markets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          targetValue: parseFloat(formData.targetValue),
          createdById: 'demo-user-id', // In production, get from auth
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create market');
      }

      setSuccess(true);
      // Reset form
      setFormData({
        title: '',
        description: '',
        ttiMetric: '',
        targetThreshold: '',
        targetValue: '',
        scheduledStart: '',
        votingDuration: 300,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Auto-generate title when metric is selected
    if (name === 'ttiMetric') {
      const metric = ttiMetrics.find((m) => m.value === value);
      if (metric) {
        setFormData((prev) => ({
          ...prev,
          ttiMetric: value,
          title: metric.example,
        }));
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Create New Market</h1>
          <p className="text-gray-600 mt-1">
            Set up a prediction market for your next meeting
          </p>
        </div>

        {success && (
          <Card className="mb-6 bg-green-50 border-green-200">
            <div className="text-green-800">
              ✅ Market created successfully! You can now activate it during your meeting.
            </div>
          </Card>
        )}

        {error && (
          <Card className="mb-6 bg-red-50 border-red-200">
            <div className="text-red-800">{error}</div>
          </Card>
        )}

        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <CardHeader title="TTI Metric" subtitle="Select the metric you want to predict" />
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target to Improve Metric
              </label>
              <select
                name="ttiMetric"
                value={formData.ttiMetric}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a metric...</option>
                {ttiMetrics.map((metric) => (
                  <option key={metric.value} value={metric.value}>
                    {metric.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question Preview
              </label>
              <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg">
                {formData.title || 'Select a metric to see the question preview'}
              </div>
            </div>
          </Card>

          <Card className="mb-6">
            <CardHeader title="Target Details" subtitle="Define the specific target" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Condition
                </label>
                <select
                  name="targetThreshold"
                  value={formData.targetThreshold}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select condition...</option>
                  <option value="exceed">Greater than (>)</option>
                  <option value="meet">At least (≥)</option>
                  <option value="below">Less than (<)</option>
                  <option value="equal">Equal to (=)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Value
                </label>
                <input
                  type="number"
                  name="targetValue"
                  value={formData.targetValue}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 5.5"
                  required
                />
              </div>
            </div>
          </Card>

          <Card className="mb-6">
            <CardHeader 
              title="Timing" 
              subtitle="Set when this market will be active"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Scheduled Start Time
                </label>
                <input
                  type="datetime-local"
                  name="scheduledStart"
                  value={formData.scheduledStart}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty to activate manually during meeting
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Voting Duration
                </label>
                <select
                  name="votingDuration"
                  value={formData.votingDuration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={120}>2 minutes (Quick pulse)</option>
                  <option value={300}>5 minutes (Standard)</option>
                  <option value={600}>10 minutes (Deep discussion)</option>
                  <option value={900}>15 minutes (Extended)</option>
                </select>
              </div>
            </div>
          </Card>

          <Card className="mb-6">
            <CardHeader title="Description (Optional)" subtitle="Additional context for participants" />
            
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Add any relevant context or background information..."
            />
          </Card>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Market'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
