/**
 * App : composition principale.
 * - En-tête : titre, sélecteur de vue, bouton mode édition (code d'accès).
 * - Corps : panneau admin (si édition) + visualiseur + fiche latérale.
 * - Modale de saisie du code d'accès et formulaire d'édition d'équipement.
 */

import { useState } from 'react'
import AdminPanel from './components/AdminPanel'
import EquipementForm from './components/EquipementForm'
import FichePanel from './components/FichePanel'
import TapisViewer from './components/TapisViewer'
import ViewSelector from './components/ViewSelector'
import { useApp } from './context/AppContext'
import { equipementsService } from './services/equipementsService'
import type { Equipement, Hotspot } from './types'

/** État du formulaire d'édition : création (avec position) ou modification. */
interface EditionEnCours {
  equipement: Equipement | null
  position?: { x: number; y: number }
}

export default function App() {
  const {
    donnees,
    vueActive,
    equipementOuvert,
    modeEdition,
    fermerFiche,
    activerEdition,
    quitterEdition,
    enregistrerDonnees,
  } = useApp()

  const [codeSaisi, setCodeSaisi] = useState('')
  const [modaleCodeOuverte, setModaleCodeOuverte] = useState(false)
  const [erreurCode, setErreurCode] = useState(false)
  const [edition, setEdition] = useState<EditionEnCours | null>(null)

  const soumettreCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (activerEdition(codeSaisi)) {
      setModaleCodeOuverte(false)
      setCodeSaisi('')
      setErreurCode(false)
    } else {
      setErreurCode(true)
    }
  }

  /** Clic sur l'image en édition : prépare la création d'un équipement à cette position. */
  const onClicImage = (x: number, y: number) => {
    setEdition({ equipement: null, position: { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 } })
  }

  /** Clic sur un hotspot en édition : ouvre la fiche de l'équipement pour modification. */
  const onClicHotspotEdition = (hotspot: Hotspot) => {
    const equipement = donnees.equipements.find((e) => e.id === hotspot.equipementId) ?? null
    setEdition({ equipement, position: { x: hotspot.x, y: hotspot.y } })
  }

  const enregistrerEquipement = (equipement: Equipement) => {
    if (edition?.equipement) {
      // Modification d'un équipement existant
      enregistrerDonnees(equipementsService.mettreAJourEquipement(donnees, equipement))
    } else if (edition?.position) {
      // Création : nouvel équipement + hotspot à la position cliquée
      const nouvelId = `eq-${Date.now().toString(36)}`
      const nouvelEquipement: Equipement = { ...equipement, id: nouvelId }
      const nouveauHotspot: Hotspot = {
        id: `hs-${Date.now().toString(36)}`,
        equipementId: nouvelId,
        x: edition.position.x,
        y: edition.position.y,
      }
      enregistrerDonnees(equipementsService.ajouterEquipement(donnees, nouvelEquipement, vueActive.id, nouveauHotspot))
    }
    setEdition(null)
  }

  return (
    <div className="flex h-screen flex-col bg-industriel-900 text-gray-100">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-industriel-600 bg-industriel-800 px-4 py-3">
        <div>
          <h1 className="text-lg font-extrabold tracking-tight">
            FICAP <span className="text-accent-orange">FUNBELT</span>
          </h1>
          <p className="text-xs text-gray-400">Fiches techniques interactives — tapis roulant industriel</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ViewSelector />
          {modeEdition ? (
            <button
              type="button"
              onClick={quitterEdition}
              className="rounded-lg bg-accent-orange px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Quitter l'édition
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setModaleCodeOuverte(true)}
              className="rounded-lg bg-industriel-600 px-4 py-2 text-sm font-semibold hover:bg-accent-bleu"
            >
              Mode édition
            </button>
          )}
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col md:flex-row">
        {modeEdition && <AdminPanel onEditEquipement={(eq) => setEdition({ equipement: eq })} />}
        <div className="relative min-h-0 flex-1">
          <TapisViewer
            vue={vueActive}
            onClicImage={modeEdition ? onClicImage : undefined}
            onClicHotspotEdition={modeEdition ? onClicHotspotEdition : undefined}
            onClicFond={fermerFiche}
          />
        </div>
        {equipementOuvert && !modeEdition && <FichePanel equipement={equipementOuvert} onClose={fermerFiche} />}
      </main>

      {modaleCodeOuverte && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setModaleCodeOuverte(false)}>
          <form
            onSubmit={soumettreCode}
            className="w-full max-w-sm rounded-xl bg-industriel-800 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold">Mode édition</h2>
            <p className="mt-1 text-sm text-gray-400">Veuillez saisir le code d'accès.</p>
            <input
              type="password"
              autoFocus
              value={codeSaisi}
              onChange={(e) => {
                setCodeSaisi(e.target.value)
                setErreurCode(false)
              }}
              className="mt-4 w-full rounded-md border border-industriel-600 bg-industriel-900 px-3 py-2 focus:border-accent-bleu focus:outline-none"
              placeholder="Code d'accès"
            />
            {erreurCode && <p className="mt-2 text-sm text-red-400">Code incorrect.</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModaleCodeOuverte(false)}
                className="rounded-lg bg-industriel-600 px-4 py-2 text-sm hover:bg-industriel-700"
              >
                Annuler
              </button>
              <button type="submit" className="rounded-lg bg-accent-orange px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
                Valider
              </button>
            </div>
          </form>
        </div>
      )}

      {edition && (
        <EquipementForm
          equipementInitial={edition.equipement}
          onSave={enregistrerEquipement}
          onClose={() => setEdition(null)}
        />
      )}
    </div>
  )
}
