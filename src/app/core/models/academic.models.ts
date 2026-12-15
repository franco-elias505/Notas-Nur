export interface Student {
  code: string;
  name: string;
  career: string;
  registeredAt: string;
  serviceHours: number;
}

export interface Course {
  code: string;
  name: string;
  teacher: string;
  group: string | null;
  semester: string | null;
  breakdown: GradeBreakdown;
  grade: number | null;
  attendance: number | null;
  absences: {
    AGO: number;
    SEP: number;
    OCT: number;
    NOV: number;
    DIC: number;
  };
}

export interface Period {
  id: string;
  courses: Course[];
}

export interface GradeBreakdown {
  work: string;
  continuous: string;
  exam1: string;
  exam2: string;
  finalExam: string;
}
