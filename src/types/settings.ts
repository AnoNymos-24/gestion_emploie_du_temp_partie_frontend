// Types pour les administrateurs
export interface AdminAccount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string; // ex : Webmaster, Responsable pédagogie...
  avatar?: string;
  createdAt: string;
  phone: string;
  address: string;
  nationality: string;
  carteIdentite: File | string; // Fichier (PDF/JPG/PNG)
  descriptionTache?: string; // optionnel
  authorization: string[]; // liste des pages/modules autorisés
  isBlocked?: boolean; // si true, l'accès est entièrement bloqué
  idEtablissement?: string; // si multi-établissement
}

// Types pour les paramètres d'établissement
export interface EstablishmentSettings {
  id: string;
  name: string;
  devise: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  type: 'Université' | 'Lycée' | 'Collège';
  country: string;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

// Types pour les groupes de permissions
export interface PermissionGroup {
  id: string;
  name: string;
  description: string;
  pages: string[];
}

// Types pour le journal d'activité
export interface ActivityLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}

// Types pour les permissions disponibles
export interface AvailablePage {
  id: string;
  name: string;
  category: string;
  description?: string;
}