// Core Types for ForecastIQ

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ceo' | 'coo' | 'program_manager' | 'executive';
  reputationScore: number;
  accuracyScore: number;
  createdAt: Date;
}

export interface Market {
  id: string;
  title: string;
  description: string;
  ttiMetric: string;
  targetThreshold: string;
  targetValue: number;
  status: 'pending' | 'active' | 'closed' | 'settled';
  createdBy: string;
  createdAt: Date;
  scheduledStart?: Date;
  startTime?: Date;
  endTime?: Date;
  votingDurationSeconds: number;
  qrCodeUrl?: string;
  uniqueUrl?: string;
}

export interface Vote {
  id: string;
  marketId: string;
  userId: string;
  choice: 'yes' | 'no';
  confidence?: number;
  rationale?: string;
  isAnonymous: boolean;
  createdAt: Date;
}

export interface MarketResult {
  marketId: string;
  yesVotes: number;
  noVotes: number;
  yesPercentage: number;
  noPercentage: number;
  totalVotes: number;
  finalOutcome?: 'yes' | 'no' | 'pending';
  settledAt?: Date;
}

export interface BowlingChartData {
  month: string;
  prediction: number;
  actual: number;
  accuracy: number;
}

export interface A3Report {
  id: string;
  marketId: string;
  problemStatement: string;
  background: string;
  currentState: string;
  targetCondition: string;
  rootCauseAnalysis: string;
  countermeasures: Countermeasure[];
  plan: string;
  followUpDate: Date;
  status: 'draft' | 'in_progress' | 'completed';
  createdAt: Date;
}

export interface Countermeasure {
  id: string;
  description: string;
  owner: string;
  dueDate: Date;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface Team {
  id: string;
  name: string;
  members: string[];
  markets: string[];
}

export interface Notification {
  id: string;
  userId: string;
  type: 'market_created' | 'reminder' | 'result' | 'a3_trigger';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  type: 'market_open' | 'market_close' | 'meeting';
  relatedMarketId?: string;
}

export interface ReputationHistory {
  userId: string;
  date: Date;
  score: number;
  change: number;
}
