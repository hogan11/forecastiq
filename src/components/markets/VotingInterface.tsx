'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface VotingInterfaceProps {
  marketId: string;
  question: string;
  description?: string;
  duration: number;
  onSubmit: (choice: 'yes' | 'no', rationale?: string) => void;
  onClose?: () => void;
}

export function VotingInterface({
  marketId,
  question,
  description,
  duration,
  onSubmit,
  onClose,
}: VotingInterfaceProps) {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [rationale, setRationale] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(duration);

  // Timer effect
  useState(() => {
    if (submitted) return;
    
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!choice) {
            // Auto-submit if time runs out without choice
            setSubmitted(true);
            onClose?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  });

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (choice) {
      onSubmit(choice, rationale || undefined);
      setSubmitted(true);
      onClose?.();
    }
  };

  if (submitted) {
    return (
      <Card className="text-center py-8">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Vote Submitted</h3>
        <p className="text-gray-600">Your vote is anonymous and has been recorded.</p>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto">
      {/* Timer */}
      <div className="flex items-center justify-center mb-6">
        <div className={`
          px-4 py-2 rounded-full text-lg font-mono font-medium
          ${timeRemaining < 30 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}
        `}>
          ⏱️ {formatTime(timeRemaining)} remaining
        </div>
      </div>

      {/* Question */}
      <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
        {question}
      </h3>
      {description && (
        <p className="text-gray-600 text-center text-sm mb-6">{description}</p>
      )}

      {/* Choices */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => setChoice('yes')}
          className={`
            p-6 rounded-xl border-2 text-center transition-all
            ${choice === 'yes'
              ? 'border-green-500 bg-green-50 text-green-700'
              : 'border-gray-200 hover:border-green-300 text-gray-700'
            }
          `}
        >
          <div className="text-3xl mb-2">👍</div>
          <div className="font-semibold">YES</div>
          <div className="text-sm text-gray-500 mt-1">I believe we will hit this target</div>
        </button>

        <button
          onClick={() => setChoice('no')}
          className={`
            p-6 rounded-xl border-2 text-center transition-all
            ${choice === 'no'
              ? 'border-red-500 bg-red-50 text-red-700'
              : 'border-gray-200 hover:border-red-300 text-gray-700'
            }
          `}
        >
          <div className="text-3xl mb-2">👎</div>
          <div className="font-semibold">NO</div>
          <div className="text-sm text-gray-500 mt-1">I don't think we'll make it</div>
        </button>
      </div>

      {/* Optional rationale */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Why? (optional)
        </label>
        <textarea
          value={rationale}
          onChange={(e) => setRationale(e.target.value)}
          placeholder="Briefly explain your reasoning..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={2}
        />
      </div>

      {/* Privacy notice */}
      <p className="text-xs text-gray-500 text-center mb-4">
        🔒 Your vote is completely anonymous
      </p>

      {/* Submit */}
      <Button
        onClick={handleSubmit}
        disabled={!choice}
        className="w-full"
        size="lg"
      >
        Submit Vote
      </Button>
    </Card>
  );
}
