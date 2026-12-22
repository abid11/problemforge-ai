export type Subject = 'math' | 'physics' | 'chemistry' | 'biology' | 'computer';

export type DifficultyLevel = 'support' | 'core' | 'challenge';

export type TopicId =
  // Math (15)
  | 'fractions'
  | 'percentages'
  | 'ratio'
  | 'linear_equations'
  | 'simultaneous_equations'
  | 'quadratic_equations'
  | 'indices'
  | 'sequences'
  | 'pythagoras'
  | 'trigonometry'
  | 'area_perimeter'
  | 'volume'
  | 'probability'
  | 'averages'
  | 'gradient'
  // Physics (6)
  | 'speed_motion'
  | 'acceleration'
  | 'forces'
  | 'energy'
  | 'electricity'
  | 'density_pressure'
  // Chemistry (5)
  | 'moles_stoichiometry'
  | 'concentration_titration'
  | 'ph_acids_bases'
  | 'atomic_structure'
  | 'enthalpy_gas_laws'
  // Biology (5)
  | 'genetics_punnett'
  | 'magnification_cells'
  | 'enzyme_rates'
  | 'population_ecology'
  | 'osmosis_respiration'
  // Computer Science (5)
  | 'binary_hex'
  | 'logic_gates'
  | 'data_storage_bandwidth'
  | 'algorithms_complexity'
  | 'networking_subnetting'
  // User-defined custom topic
  | 'custom';

export type DiagramSpec =
  | {
      kind: 'right_triangle';
      aLabel: string;
      bLabel: string;
      cLabel: string;
      angleLabel?: string;
    }
  | {
      kind: 'rectangle_or_trapezium';
      shape: 'rectangle' | 'triangle' | 'trapezium' | 'circle';
      labels: string[];
    }
  | {
      kind: 'prism_or_cylinder';
      shape: 'cuboid' | 'cylinder' | 'triangular_prism';
      labels: string[];
    }
  | {
      kind: 'coordinate_line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }
  | {
      kind: 'parabola';
      r1: number;
      r2: number;
      a: number;
      equationLabel: string;
    }
  | {
      kind: 'kinematics_graph';
      u: number;
      v: number;
      t: number;
      mode: 'velocity_time' | 'distance_time';
    }
  | {
      kind: 'probability_bag';
      counts: Array<{ label: string; count: number; color: string }>;
    }
  | {
      kind: 'energy_ramp';
      heightLabel: string;
      massLabel: string;
      speedLabel: string;
    }
  | {
      kind: 'free_body';
      massLabel: string;
      forceRightLabel: string;
      forceLeftLabel?: string;
    }
  | {
      kind: 'circuit';
      voltageLabel: string;
      resistorLabels: string[];
      topology: 'single' | 'series' | 'parallel';
    }
  | {
      kind: 'bohr_atom';
      symbol: string;
      protons: number;
      neutrons: number;
      shells: number[];
    }
  | {
      kind: 'punnett_square';
      parent1: [string, string];
      parent2: [string, string];
    }
  | {
      kind: 'trophic_pyramid';
      levels: Array<{ name: string; energyLabel: string }>;
    }
  | {
      kind: 'logic_gate';
      gate: 'AND' | 'OR' | 'NAND' | 'XOR';
      inputA: string;
      inputB: string;
    };

export interface GeneratedQuestion {
  id: string;
  topic: TopicId;
  topicLabel: string;
  subject: Subject | 'custom';
  level: DifficultyLevel;
  marks: number;
  question: string;
  originalQuestion: string;
  answer: string;
  solution: string;
  numericCore: string[];
  aiContextualized?: boolean;
  diagram?: DiagramSpec;
}

export interface TopicMeta {
  id: TopicId;
  label: string;
  subject: Subject;
  gradeBand: string;
  formulaHint: string;
  summary: string;
}

export interface WorksheetSection {
  level: DifficultyLevel;
  title: string;
  variantLabel?: string;
  questions: GeneratedQuestion[];
}

export interface SavedWorksheet {
  id: string;
  userId?: string;
  title: string;
  subject: Subject | 'mixed' | 'custom';
  topic: TopicId;
  topicLabel: string;
  customTopicName?: string;
  customSubjectName?: string;
  customGradeBand?: string;
  level: DifficultyLevel | 'all_levels' | 'variants_ab';
  teacherName: string;
  schoolName: string;
  showStudentFields: boolean;
  showDiagrams: boolean;
  sections: WorksheetSection[];
  createdAt: string;
  questionCount: number;
}

export type UserRole = 'user' | 'admin';
export type UserPlan = 'free' | 'pro';
export type UserStatus = 'active' | 'suspended';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: UserPlan;
  status: UserStatus;
  schoolName: string;
  teacherTitle: string;
  worksheetsThisMonth: number;
  usageMonth: string;
  totalWorksheetsCreated: number;
  createdAt: string;
}

export interface AnalyticsSummary {
  totalSheetsGenerated: number;
  totalQuestionsGenerated: number;
  aiContextualizedSheets: number;
  waitlistCount: number;
  savedWorksheetsCount: number;
  topicBreakdown: Array<{ topic: TopicId; label: string; count: number }>;
  levelBreakdown: Record<DifficultyLevel, number>;
  recentWaitlist: Array<{ email: string; role?: string; createdAt: string }>;
}

export interface AdminOverviewData {
  metrics: {
    totalUsers: number;
    proUsers: number;
    freeUsers: number;
    estimatedMrrUsd: number;
    totalSheetsGenerated: number;
    totalQuestionsGenerated: number;
    savedWorksheetsCount: number;
    waitlistCount: number;
  };
  users: PublicUser[];
  waitlist: Array<{ email: string; role?: string; createdAt: string }>;
  recentEvents: Array<{
    userId?: string;
    topics: TopicId[];
    customTopic?: string;
    level: string;
    questionCount: number;
    aiContextualized: boolean;
    createdAt: string;
  }>;
  topicBreakdown: Array<{ topic: TopicId; label: string; count: number }>;
}
