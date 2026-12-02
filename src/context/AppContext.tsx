/**
 * Contexte global de l'application : données, vue active, panneau ouvert,
 * mode édition. Gestion d'état simple via useState + useContext.
 */

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { CODE_ADMIN } from '../config'
import { equipementsService } from '../services/equipementsService'
import type { DonneesInstallation, Equipement, Hotspot, Vue } from '../types'

interface AppContextValue {
  donnees: DonneesInstallation
  vueActive: Vue
  /** Id de l'équipement dont la fiche est ouverte (null = panneau fermé) */
  equipementOuvert: Equipement | null
  modeEdition: boolean
  /** Id du hotspot actuellement sélectionné (surligné) */
  hotspotActifId: string | null
  setVueActive: (vueId: string) => void
  ouvrirFiche: (hotspot: Hotspot) => void
  fermerFiche: () => void
  activerEdition: (code: string) => boolean
  quitterEdition: () => void
  enregistrerDonnees: (d: DonneesInstallation) => void
  reinitialiserDonnees: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [donnees, setDonnees] = useState<DonneesInstallation>(() => equipementsService.chargerOuInitialiser())
  const [vueActiveId, setVueActiveId] = useState<string>(() => donnees.vues[0]?.id ?? '')
  const [equipementOuvertId, setEquipementOuvertId] = useState<string | null>(null)
  const [hotspotActifId, setHotspotActifId] = useState<string | null>(null)
  const [modeEdition, setModeEdition] = useState(false)

  const vueActive = useMemo(
    () => donnees.vues.find((v) => v.id === vueActiveId) ?? donnees.vues[0],
    [donnees, vueActiveId],
  )

  const equipementOuvert = useMemo(
    () => donnees.equipements.find((e) => e.id === equipementOuvertId) ?? null,
    [donnees, equipementOuvertId],
  )

  const enregistrerDonnees = useCallback((nouvelles: DonneesInstallation) => {
    equipementsService.sauvegarder(nouvelles)
    setDonnees(nouvelles)
  }, [])

  const reinitialiserDonnees = useCallback(() => {
    const seed = equipementsService.reinitialiser()
    setDonnees(seed)
    setVueActiveId(seed.vues[0]?.id ?? '')
    setEquipementOuvertId(null)
    setHotspotActifId(null)
  }, [])

  const setVueActive = useCallback((vueId: string) => {
    setVueActiveId(vueId)
    setEquipementOuvertId(null)
    setHotspotActifId(null)
  }, [])

  const ouvrirFiche = useCallback((hotspot: Hotspot) => {
    setHotspotActifId(hotspot.id)
    setEquipementOuvertId(hotspot.equipementId)
  }, [])

  const fermerFiche = useCallback(() => {
    setEquipementOuvertId(null)
    setHotspotActifId(null)
  }, [])

  const activerEdition = useCallback((code: string) => {
    if (code === CODE_ADMIN) {
      setModeEdition(true)
      return true
    }
    return false
  }, [])

  const quitterEdition = useCallback(() => {
    setModeEdition(false)
    setEquipementOuvertId(null)
    setHotspotActifId(null)
  }, [])

  const valeur = useMemo<AppContextValue>(
    () => ({
      donnees,
      vueActive,
      equipementOuvert,
      modeEdition,
      hotspotActifId,
      setVueActive,
      ouvrirFiche,
      fermerFiche,
      activerEdition,
      quitterEdition,
      enregistrerDonnees,
      reinitialiserDonnees,
    }),
    [
      donnees,
      vueActive,
      equipementOuvert,
      modeEdition,
      hotspotActifId,
      setVueActive,
      ouvrirFiche,
      fermerFiche,
      activerEdition,
      quitterEdition,
      enregistrerDonnees,
      reinitialiserDonnees,
    ],
  )

  return <AppContext.Provider value={valeur}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp doit être utilisé dans un AppProvider')
  return ctx
}
