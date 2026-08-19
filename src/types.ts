export interface ModuleData {
  id: string;
  number: string; // e.g. "01", "02"
  title: string;
  subtitle: string;
  description: string;
  durationHours: number;
  topics: string[];
  biologicalLaws?: string[];
  keyTakeaway: string;
}

export interface IntakeCohort {
  id: string;
  name: string;
  startDate: string;
  schedule: string;
  modality: string; // "Zoom En Vivo + Aula Virtual 24/7"
  status: 'Inscripciones Abiertas' | 'Últimos Cupos' | 'Próximamente';
  spotsLeft: number;
  priceUSD: number;
  priceARS: number;
  installmentsUSD: string;
}

export interface SymptomEntry {
  id: string;
  symptomName: string;
  category: 'Digestivo' | 'Piel' | 'Respiratorio' | 'Osteoarticular' | 'Nervioso' | 'Endocrino' | 'Corazón y Sangre';
  organ: string;
  emotionalConflict: string;
  biologicalSense: string;
  activePhaseDescription: string;
  healingPhaseDescription: string;
  reflectionQuestion: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  profession: string;
  tier: 'completa' | 'individual' | 'consulta';
  selectedCohortId: string;
  paymentMethod: 'mercadopago' | 'tarjeta' | 'transferencia';
  discountCode: string;
  notes: string;
}
