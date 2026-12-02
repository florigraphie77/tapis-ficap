/**
 * Couche d'accès aux données ("repository").
 *
 * Implémentation par défaut : localStorage (prototype 100 % autonome,
 * les PDF sont stockés en data URL). Pour brancher une vraie API,
 * il suffit de créer une classe implémentant `EquipementsRepository`
 * (ex. appels fetch vers /api/equipements) et de la passer à
 * `creerServiceEquipements` — aucun composant ne change.
 */

import { CLE_STOCKAGE } from '../config'
import { donneesExemple } from '../data/seed'
import type { DonneesInstallation, Equipement, Hotspot, Vue } from '../types'
import { genererPdfDataUrl } from './pdfService'

export interface EquipementsRepository {
  charger(): DonneesInstallation | null
  sauvegarder(donnees: DonneesInstallation): void
  reinitialiser(): void
}

/** Repository localStorage. */
export const localStorageRepository: EquipementsRepository = {
  charger(): DonneesInstallation | null {
    try {
      const brut = localStorage.getItem(CLE_STOCKAGE)
      if (!brut) return null
      return JSON.parse(brut) as DonneesInstallation
    } catch {
      return null
    }
  },
  sauvegarder(donnees: DonneesInstallation): void {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(donnees))
  },
  reinitialiser(): void {
    localStorage.removeItem(CLE_STOCKAGE)
  },
}

/**
 * Façade métier utilisée par les composants.
 * Délègue la persistance au repository injecté.
 */
export class EquipementsService {
  constructor(private readonly repo: EquipementsRepository) {}

  /** Charge les données stockées, ou initialise avec les exemples du gabarit. */
  chargerOuInitialiser(): DonneesInstallation {
    const sauvegarde = this.repo.charger()
    if (sauvegarde && sauvegarde.vues.length > 0) return sauvegarde
    const seed = donneesExemple()
    this.repo.sauvegarder(seed)
    return seed
  }

  sauvegarder(donnees: DonneesInstallation): void {
    this.repo.sauvegarder(donnees)
  }

  reinitialiser(): DonneesInstallation {
    this.repo.reinitialiser()
    return this.chargerOuInitialiser()
  }

  ajouterEquipement(
    donnees: DonneesInstallation,
    equipement: Equipement,
    vueId: string,
    hotspot: Hotspot,
  ): DonneesInstallation {
    return {
      equipements: [...donnees.equipements, equipement],
      vues: donnees.vues.map((v) => (v.id === vueId ? { ...v, hotspots: [...v.hotspots, hotspot] } : v)),
    }
  }

  mettreAJourEquipement(donnees: DonneesInstallation, equipement: Equipement): DonneesInstallation {
    return {
      ...donnees,
      equipements: donnees.equipements.map((e) => (e.id === equipement.id ? equipement : e)),
    }
  }

  supprimerEquipement(donnees: DonneesInstallation, equipementId: string): DonneesInstallation {
    return {
      equipements: donnees.equipements.filter((e) => e.id !== equipementId),
      vues: donnees.vues.map((v) => ({
        ...v,
        hotspots: v.hotspots.filter((h) => h.equipementId !== equipementId),
      })),
    }
  }

  ajouterHotspot(donnees: DonneesInstallation, vueId: string, hotspot: Hotspot): DonneesInstallation {
    return {
      ...donnees,
      vues: donnees.vues.map((v) => (v.id === vueId ? { ...v, hotspots: [...v.hotspots, hotspot] } : v)),
    }
  }

  supprimerHotspot(donnees: DonneesInstallation, vueId: string, hotspotId: string): DonneesInstallation {
    return {
      ...donnees,
      vues: donnees.vues.map((v) =>
        v.id === vueId ? { ...v, hotspots: v.hotspots.filter((h) => h.id !== hotspotId) } : v,
      ),
    }
  }

  mettreAJourVue(donnees: DonneesInstallation, vue: Vue): DonneesInstallation {
    return { ...donnees, vues: donnees.vues.map((v) => (v.id === vue.id ? vue : v)) }
  }

  /** Régénère le PDF d'un équipement à partir de son contenu textuel. */
  regenererPdf(equipement: Equipement): Equipement {
    return {
      ...equipement,
      pdfData: genererPdfDataUrl(`${equipement.reference} – ${equipement.designation}`, equipement.contenuPdf),
      pdfNom: equipement.pdfNom || `${equipement.reference}.pdf`,
    }
  }
}

/** Service par défaut, branché sur le localStorage. */
export const equipementsService = new EquipementsService(localStorageRepository)
