/**
 * Modèle de données de l'application.
 * Chaque équipement correspond à une fiche technique du gabarit FICAP.
 */

export interface Caracteristique {
  cle: string
  valeur: string
}

export interface Equipement {
  id: string
  reference: string
  designation: string
  zone: string
  caracteristiques: Caracteristique[]
  pdfNom: string
  /** Data URL (base64) ou URL du PDF technique */
  pdfData: string
  /** Date de dernière mise à jour au format ISO (AAAA-MM-JJ) */
  dateMaj: string
  /** Lignes textuelles utilisées pour générer le PDF (contenu extrait du gabarit) */
  contenuPdf: string[]
}

export interface Hotspot {
  id: string
  equipementId: string
  /** Position en pourcentage de la largeur de l'image (0-100) */
  x: number
  /** Position en pourcentage de la hauteur de l'image (0-100) */
  y: number
}

export interface Vue {
  id: string
  nom: string
  image: string
  description: string
  hotspots: Hotspot[]
}

export interface DonneesInstallation {
  vues: Vue[]
  equipements: Equipement[]
}
