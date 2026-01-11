export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProposalRequest {
  eventType: string;
  attendees: number;
  location: string;
  budget: string;
  requirements: string;
}

export interface GeneratedProposal {
  concept: string;
  highlights: string[];
  estimatedCost: string;
  timeline: string;
}
