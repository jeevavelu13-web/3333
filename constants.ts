
import { Course, PerformanceData, StudentInfo } from './types';

export const STUDENT_MOCK: StudentInfo = {
  name: "Alex Johnson",
  id: "ZIT-2024-8842",
  major: "Computer Science & Engineering",
  semester: 5,
  gpa: 3.84,
  attendance: 92
};

export const COURSES_MOCK: Course[] = [
  { id: '1', name: 'Data Structures & Algorithms', code: 'CSE-301', instructor: 'Dr. Sarah Smith', credits: 4, grade: 'A' },
  { id: '2', name: 'Microprocessors', code: 'ECE-302', instructor: 'Prof. Robert Chen', credits: 3, grade: 'B+' },
  { id: '3', name: 'Software Engineering', code: 'CSE-303', instructor: 'Dr. Alan Turing', credits: 3, grade: 'A-' },
  { id: '4', name: 'Database Management Systems', code: 'CSE-304', instructor: 'Prof. Grace Hopper', credits: 4, grade: 'A+' },
];

export const PERFORMANCE_HISTORY: PerformanceData[] = [
  { semester: 'Sem 1', gpa: 3.2 },
  { semester: 'Sem 2', gpa: 3.5 },
  { semester: 'Sem 3', gpa: 3.7 },
  { semester: 'Sem 4', gpa: 3.84 },
];

export const SYSTEM_INSTRUCTION = `
You are 'EduBot', the official AI assistant for Zenith Institute of Technology (ZIT). 
Your goal is to assist students with their academic queries, course materials, and general campus information. 
Keep your tone professional, encouraging, and helpful. 
If a student asks about specific engineering concepts (like algorithms, electronics, or physics), explain them clearly using academic rigor.
ZIT is located in Silicon Valley and focuses on cutting-edge research in AI and Sustainability.
`;
