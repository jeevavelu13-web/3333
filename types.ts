
export interface StudentInfo {
  name: string;
  id: string;
  major: string;
  semester: number;
  gpa: number;
  attendance: number;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  credits: number;
  grade?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface PerformanceData {
  semester: string;
  gpa: number;
}
