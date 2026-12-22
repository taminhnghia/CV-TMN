export interface PersonalInfo {
  name: string;
  title: string;
  titleEnglish: string;
  phone: string;
  email: string;
  address: string;
  linkedin: string;
  website?: string;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  titleEnglish: string;
  description: string;
  highlights: string[];
}

export interface CompetencyGroup {
  category: string;
  skills: string[];
}

export interface WorkExperience {
  id: string;
  role: string;
  roleEnglish?: string;
  company: string;
  location: string;
  period: string;
  description: string;
  responsibilities: string[];
  keyAchievements?: string[];
  industries?: string[];
}

export interface ProjectDetail {
  id: string;
  group: string;
  title: string;
  role: string;
  description: string;
  bullets: string[];
}

export interface EducationDetail {
  degree: string;
  institution: string;
  year: string;
}

export interface ProfessionalAchievement {
  metric: string;
  label: string;
  description: string;
}
