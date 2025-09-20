import { addDays, subDays, addHours, format, startOfDay } from 'date-fns';
import { fr } from 'date-fns/locale';

// Types
export interface Appointment {
  id: string;
  clientName: string;
  service: string;
  date: Date;
  duration: number; // durée en minutes
  status: 'confirmé' | 'en attente' | 'annulé';
  phone: string;
  email: string;
  notes?: string;
  isNew?: boolean;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  appointmentsCount: number;
  lastVisit: Date;
  profileImage: string;
}

export interface StatData {
  name: string;
  value: number;
  prevValue: number;
  change: number;
  icon: string;
  color: string;
}

export interface ChartData {
  name: string;
  appointments: number;
  revenue: number;
}

// Données mockées
const today = new Date();

export const appointmentsData: Appointment[] = [
  {
    id: '1',
    clientName: 'Sophie Martin',
    service: 'Consultation stratégique',
    date: addHours(today, 2),
    duration: 60,
    status: 'confirmé',
    phone: '06 12 34 56 78',
    email: 'sophie.martin@example.com',
    notes: 'Premier rendez-vous',
    isNew: true,
  },
  {
    id: '2',
    clientName: 'Thomas Dubois',
    service: 'Suivi de projet',
    date: addHours(addDays(today, 1), 10),
    duration: 45,
    status: 'confirmé',
    phone: '06 98 76 54 32',
    email: 'thomas.dubois@example.com',
  },
  {
    id: '3',
    clientName: 'Julie Moreau',
    service: 'Session de coaching',
    date: addHours(today, 4),
    duration: 90,
    status: 'en attente',
    phone: '07 11 22 33 44',
    email: 'julie.moreau@example.com',
    isNew: true,
  },
  {
    id: '4',
    clientName: 'Antoine Leroy',
    service: 'Analyse des besoins',
    date: addHours(addDays(today, 2), 14),
    duration: 60,
    status: 'confirmé',
    phone: '06 55 66 77 88',
    email: 'antoine.leroy@example.com',
  },
  {
    id: '5',
    clientName: 'Émilie Bernard',
    service: 'Consultation stratégique',
    date: addHours(subDays(today, 1), 11),
    duration: 60,
    status: 'annulé',
    phone: '07 99 88 77 66',
    email: 'emilie.bernard@example.com',
    notes: 'À recontacter',
  },
  {
    id: '6',
    clientName: 'Lucas Petit',
    service: 'Révision de projet',
    date: addHours(addDays(today, 3), 16),
    duration: 45,
    status: 'confirmé',
    phone: '06 11 33 55 77',
    email: 'lucas.petit@example.com',
  },
  {
    id: '7',
    clientName: 'Camille Durand',
    service: 'Session de coaching',
    date: addHours(addDays(today, 1), 15),
    duration: 90,
    status: 'confirmé',
    phone: '07 22 44 66 88',
    email: 'camille.durand@example.com',
  }
];

export const clientsData: Client[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    phone: '06 12 34 56 78',
    appointmentsCount: 5,
    lastVisit: subDays(today, 7),
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    email: 'thomas.dubois@example.com',
    phone: '06 98 76 54 32',
    appointmentsCount: 3,
    lastVisit: subDays(today, 14),
    profileImage: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '3',
    name: 'Julie Moreau',
    email: 'julie.moreau@example.com',
    phone: '07 11 22 33 44',
    appointmentsCount: 8,
    lastVisit: subDays(today, 2),
    profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '4',
    name: 'Antoine Leroy',
    email: 'antoine.leroy@example.com',
    phone: '06 55 66 77 88',
    appointmentsCount: 2,
    lastVisit: subDays(today, 21),
    profileImage: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80'
  }
];

export const statsData: StatData[] = [
  {
    name: 'Rendez-vous du jour',
    value: 8,
    prevValue: 6,
    change: 33.3,
    icon: 'calendar',
    color: '#007BFF'
  },
  {
    name: 'Taux d\'occupation',
    value: 87,
    prevValue: 75,
    change: 16,
    icon: 'chart-bar',
    color: '#7B1FA2'
  },
  {
    name: 'Nouveaux clients',
    value: 12,
    prevValue: 10,
    change: 20,
    icon: 'users',
    color: '#40E0D0'
  },
  {
    name: 'Revenus du mois',
    value: 5860,
    prevValue: 5100,
    change: 14.9,
    icon: 'euro-sign',
    color: '#2E7D32'
  }
];

// Données pour les graphiques
export const weeklyChartData: ChartData[] = [
  { name: 'Lun', appointments: 4, revenue: 420 },
  { name: 'Mar', appointments: 7, revenue: 740 },
  { name: 'Mer', appointments: 5, revenue: 550 },
  { name: 'Jeu', appointments: 8, revenue: 890 },
  { name: 'Ven', appointments: 9, revenue: 950 },
  { name: 'Sam', appointments: 11, revenue: 1200 },
  { name: 'Dim', appointments: 0, revenue: 0 }
];

export const monthlyChartData: ChartData[] = Array.from({ length: 30 }, (_, i) => {
  const randomAppointments = Math.floor(Math.random() * 15) + 1;
  return {
    name: format(addDays(startOfDay(subDays(today, 29)), i), 'dd', { locale: fr }),
    appointments: i % 7 === 0 ? 0 : randomAppointments,
    revenue: i % 7 === 0 ? 0 : randomAppointments * 110
  };
});

export const services = [
  { id: '1', name: 'Consultation stratégique', duration: 60, price: 120 },
  { id: '2', name: 'Session de coaching', duration: 90, price: 180 },
  { id: '3', name: 'Suivi de projet', duration: 45, price: 90 },
  { id: '4', name: 'Analyse des besoins', duration: 60, price: 110 },
  { id: '5', name: 'Révision de projet', duration: 45, price: 85 }
];

export const notifications = [
  {
    id: '1',
    type: 'appointment',
    message: 'Sophie Martin a confirmé son rendez-vous',
    time: '10 minutes',
    read: false
  },
  {
    id: '2',
    type: 'system',
    message: 'Mise à jour du système effectuée avec succès',
    time: '1 heure',
    read: true
  },
  {
    id: '3',
    type: 'appointment',
    message: 'Julie Moreau a demandé un nouveau rendez-vous',
    time: '2 heures',
    read: false
  },
  {
    id: '4',
    type: 'reminder',
    message: 'Rappel : Rendez-vous avec Antoine Leroy demain à 14h',
    time: '3 heures',
    read: false
  }
];

// Données pour les créneaux horaires disponibles
export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', 
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
];

// Status des rendez-vous pour le code couleur
export const statusColors = {
  'confirmé': 'bg-green-500',
  'en attente': 'bg-yellow-500',
  'annulé': 'bg-red-500'
};

export const statusLabels = {
  'confirmé': 'Confirmé',
  'en attente': 'En attente',
  'annulé': 'Annulé'
};
