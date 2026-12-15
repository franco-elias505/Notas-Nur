import { Period, Student } from '../models/academic.models';

export const STUDENT: Student = {
  code: '0789495',
  name: 'Moreira Ulloa, Suely',
  career: '0003',
  registeredAt: '28/7/2026',
  serviceHours: 82,
};

export const PERIODS: Period[] = [
  { id: '2026-2', courses: [
    { code: '071018', name: 'Análisis e Interpretación de Estados Financieros', teacher: 'LANDIVAR, FREDDY', group: 'A', semester: null, breakdown: { work: '20/20', continuous: '18/20', exam1: '13/15', exam2: '12/15', finalExam: '17/30' }, grade: 80, attendance: null, absences: { MAR: 0, ABR: 0, MAY: 0, JUN: 0, JUL: 0 } },
    { code: '070999', name: 'Emprendimientos para el Desarrollo I', teacher: 'VELASQUEZ, RAFAEL MARCELINO', group: 'A', semester: 'F65', breakdown: { work: '18/20', continuous: '18/20', exam1: '15/15', exam2: '12/15', finalExam: '19/30' }, grade: 82, attendance: null, absences: { MAR: 0, ABR: 0, MAY: 0, JUN: 0, JUL: 0 } },
    { code: '072153', name: 'Investigación Operativa', teacher: 'VIDES, MARIOLY', group: 'A', semester: 'F67', breakdown: { work: '20/20', continuous: '18/20', exam1: '12/15', exam2: '12/15', finalExam: '17/30' }, grade: 79, attendance: null, absences: { MAR: 0, ABR: 0, MAY: 0, JUN: 0, JUL: 0 } },
    { code: '071474', name: 'Marketing I', teacher: 'RICO, ANDREA', group: 'AN1', semester: 'AF554', breakdown: { work: '18/20', continuous: '18/20', exam1: '17/20', exam2: '0/0', finalExam: '30/40' }, grade: 83, attendance: null, absences: { MAR: 0, ABR: 0, MAY: 0, JUN: 0, JUL: 0 } },
    { code: '072179', name: 'Taller de Actualización III', teacher: 'VIDES, MARIOLY', group: 'A', semester: 'F63', breakdown: { work: '20/20', continuous: '19/20', exam1: '13/15', exam2: '13/15', finalExam: '16/30' }, grade: 81, attendance: null, absences: { MAR: 0, ABR: 0, MAY: 0, JUN: 0, JUL: 0 } },
  ] },
  { id: '2026-1', courses: [] }, { id: '2025-2', courses: [] }, { id: '2025-1', courses: [] },
];

export const SCHEDULE = [
  { day: 'Lunes', time: '08:00 – 09:30', course: 'Comercio Electrónico', room: 'Aula 204' },
  { day: 'Martes', time: '10:00 – 11:30', course: 'Ingeniería Web III', room: 'Laboratorio 3' },
  { day: 'Miércoles', time: '08:00 – 09:30', course: 'Taller de Graduación', room: 'Aula 108' },
  { day: 'Jueves', time: '14:00 – 15:30', course: 'Taller Transdisciplinario', room: 'Aula 305' },
];
