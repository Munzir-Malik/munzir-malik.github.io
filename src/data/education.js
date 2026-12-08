// src/data/education.js
// NOTE: the official university degree title is pending confirmation from Munzir
// before this goes live (see MASTER PROJECT SPECIFICATION §11 — "to be verified").
export const UNIVERSITY = {
  startYear: 2025,
  i18n: {
    en: { institution: 'Northern Technical University', degree: 'Information Technology and Computer Networks' },
    ar: { institution: 'الجامعة التقنية الشمالية', degree: 'تقنية المعلومات وشبكات الحاسوب' },
  },
};

export const PREVIOUS_EDUCATION = [
  {
    id: 'high-school',
    date: 'March 2020',
    i18n: {
      en: { title: 'High School Certificate' },
      ar: { title: 'الشهادة الثانوية' },
    },
  },
  {
    id: 'secondary-school',
    date: 'February 2017',
    i18n: {
      en: { title: 'Secondary School Certificate' },
      ar: { title: 'شهادة الأساس' },
    },
  },
];

export const COURSES = [
  { id: 'cpp-uc', date: 'April 2023', i18n: { en: { title: 'C++ for Programmers', issuer: 'University of California' }, ar: { title: '‎C++‎ للمبرمجين', issuer: 'جامعة كاليفورنيا' } } },
  { id: 'data-science-ibm', date: '', i18n: { en: { title: 'Data Science', issuer: 'IBM' }, ar: { title: 'علم البيانات', issuer: 'IBM' } } },
  { id: 'graphic-fundamentals-calarts', date: 'January 2023', i18n: { en: { title: 'Fundamentals of Graphic Design', issuer: 'California Institute of the Arts' }, ar: { title: 'أساسيات التصميم الجرافيكي', issuer: 'معهد كاليفورنيا للفنون' } } },
  { id: 'typography-intro', date: 'January 2023', i18n: { en: { title: 'Introduction to Typography', issuer: '' }, ar: { title: 'مقدمة في فن الطباعة (Typography)', issuer: '' } } },
  { id: 'graphic-design-cu-boulder', date: 'December 2022', i18n: { en: { title: 'Graphic Design', issuer: 'University of Colorado Boulder' }, ar: { title: 'التصميم الجرافيكي', issuer: 'جامعة كولورادو بولدر' } } },
  { id: 'icdl', date: '', i18n: { en: { title: 'ICDL Course', issuer: '' }, ar: { title: 'دورة ICDL', issuer: '' } } },
];

export const ADDITIONAL_ACTIVITY = {
  date: '2016',
  i18n: {
    en: { title: 'Sudanese Scouts' },
    ar: { title: 'الكشافة السودانية' },
  },
};
