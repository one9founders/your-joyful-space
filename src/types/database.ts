// Custom types for the IITB Startup Ecosystem Navigator

export type StartupStage = 'ideation' | 'building' | 'launching' | 'scaling' | 'giving_back';
export type GrantStatus = 'open' | 'closing_soon' | 'closed';
export type AppRole = 'admin' | 'moderator' | 'user';
export type FavoriteType = 'grant' | 'resource' | 'program' | 'faculty' | 'event';

export interface Profile {
  id: string;
  user_id: string;
  email?: string;
  full_name?: string;
  avatar_url?: string;
  department?: string;
  batch_year?: number;
  role_at_iitb?: string;
  current_stage?: StartupStage;
  interests?: string[];
  bio?: string;
  linkedin_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Grant {
  id: string;
  name: string;
  provider: string;
  description: string;
  amount_min?: number;
  amount_max?: number;
  stage?: StartupStage[];
  domains?: string[];
  eligibility?: string[];
  required_documents?: string[];
  application_process?: string[];
  tips?: string[];
  faq?: { question: string; answer: string }[];
  status: GrantStatus;
  deadline?: string;
  application_url?: string;
  guidelines_url?: string;
  logo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface JourneyStage {
  id: string;
  stage: StartupStage;
  title: string;
  subtitle: string;
  description?: string;
  icon?: string;
  color?: string;
  resources?: {
    programs?: { name: string; url?: string; description?: string }[];
    funding?: { name: string; amount?: string; url?: string }[];
    facilities?: { name: string; description?: string }[];
    competitions?: { name: string; url?: string }[];
    courses?: { name: string; url?: string }[];
    mentorship?: { name: string; description?: string }[];
  };
  created_at: string;
  updated_at: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  item_type: FavoriteType;
  item_id: string;
  created_at: string;
}

export interface EcosystemBody {
  id: string;
  name: string;
  acronym?: string;
  description?: string;
  type?: string;
  website_url?: string;
  logo_url?: string;
  contact_email?: string;
  created_at: string;
  updated_at: string;
}

export interface Faculty {
  id: string;
  name: string;
  department?: string;
  designation?: string;
  research_areas?: string[];
  email?: string;
  profile_url?: string;
  avatar_url?: string;
  is_mentor?: boolean;
  created_at: string;
  updated_at: string;
}

// Stage display info
export const stageInfo: Record<StartupStage, { 
  label: string; 
  icon: string; 
  color: string; 
  description: string 
}> = {
  ideation: {
    label: 'Ideation',
    icon: 'Lightbulb',
    color: 'stage-ideation',
    description: 'I have an idea',
  },
  building: {
    label: 'Building',
    icon: 'Hammer',
    color: 'stage-building',
    description: 'Working on prototype',
  },
  launching: {
    label: 'Launching',
    icon: 'Rocket',
    color: 'stage-launching',
    description: 'Ready to start company',
  },
  scaling: {
    label: 'Scaling',
    icon: 'TrendingUp',
    color: 'stage-scaling',
    description: 'Growing fast',
  },
  giving_back: {
    label: 'Giving Back',
    icon: 'Star',
    color: 'stage-giving-back',
    description: 'Successful founder',
  },
};

// Format amount in INR with lakhs/crores
export function formatAmount(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(0)}L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`;
  }
  return `₹${amount}`;
}

// Get days until deadline
export function getDaysUntilDeadline(deadline: string): number {
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = deadlineDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
