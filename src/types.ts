export type TabType = 'home' | 'profile' | 'rankings' | 'leagues' | 'notifications';

export interface KPICard {
  id: string;
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  type: 'rank' | 'score' | 'growth' | 'active_challenges';
  icon: string;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  points: number | string;
  type: 'task' | 'badge' | 'team_win';
  category?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'code' | 'speed' | 'negotiation' | 'locked';
  progress?: string;
  isUnlocked: boolean;
}

export interface AlertNotification {
  id: string;
  title: string;
  description: string;
  type: 'error' | 'secondary' | 'primary';
  time: string;
  isRead: boolean;
  category: string;
  priority: 'بحرانی' | 'عادی' | 'مهم';
}

export interface UserRank {
  rank: number;
  name: string;
  team: string;
  points: number;
  change: string;
  changeType: 'up' | 'down' | 'none';
  avatar: string;
  isCurrentUser?: boolean;
  sparklineData: string; // SVG path
}

export interface LeagueLevel {
  id: string;
  name: string;
  level: string;
  membersCount: number;
  colorTheme: 'blue' | 'emerald' | 'orange' | 'rose' | 'purple' | 'teal' | 'pink' | 'slate' | 'amber' | 'sky';
  icon: string;
  description: string;
}

export interface SkillPoint {
  id: string;
  title: string;
  value: number; // out of 5
}
