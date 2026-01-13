
// Added React import to resolve missing React namespace error for React.ReactNode
import React from 'react';

export interface Plan {
  duration: number;
  total: number;
  monthly: number;
  tag: string;
  recommended?: boolean;
}

export interface Keyword {
  term: string;
  volume?: string;
}

export interface TimelineStep {
  month: string;
  tasks: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}
