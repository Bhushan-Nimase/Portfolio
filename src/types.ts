export type SectionId =
  | 'hero'
  | 'about'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'contact';

export type ScrollToSection = (id: SectionId) => void;
