/**
 * AdminPanel : barre latérale affichée en mode édition.
 * - liste des équipements (édition / suppression)
 * - changement de l'image de la vue active (upload JPG/PNG/SVG)
 * - réinitialisation sur les données d'exemple
 * L'ajout de hotspot se fait en cliquant directement sur l'image.
 */

import type { ChangeEvent } from 'react'
import { useApp } from '../context/AppContext'
import { equipementsService } from '../services/equipementsService'
import type { Equipement } from '../types'
import EquipementList from './EquipementList'

interface Props {
  onEditEquipement: (equipement: Equipement | null, position?: { x: number; y: number }) => void
}

export default function AdminPanel({ onEditEquipement }: Props) {
  const { donnees, vueActive, enregistrerDonnees, reinitialiserDonnees } = useApp()

  /** Upload d'une nouvelle image pour la vue active (converti en data URL). */
  const onChangerImage = (e: ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0]
    if (!fichier) return
    const lecteur = new FileReader()
    lecteur.onload = () => {
      const vueMiseAJour = { ...vueActive, image: String(lecteur.result) }
      enregistrerDonnees(equipementsService.mettreAJourVue(donnees, vueMiseAJour))
    }
    lecteur.readAsDataURL(fichier)
  }

  const confirmerReset = () => {
    if (window.confirm('Revenir aux données d\u2019exemple du gabarit ? Toutes les modifications seront perdues.')) {
      reinitialiserDonnees()
    }
  }

  return (
    <aside className="flex h-full w-full flex-col gap-4 overflow-y-auto border-r border-industriel-600 bg-industriel-800 p-4 text-gray-100 md:w-80 md:shrink-0">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-accent-orange">Mode édition</h2>
        <p className="mt-1 text-xs text-gray-400">
          Vue active : <span className="font-semibold text-gray-200">{vueActive.nom}</span>
        </p>
      </div>

      <div>
        <label htmlFor="upload-image" className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
          Changer l'image de la vue
        </label>
        <input
          id="upload-image"
          type="file"
          accept="image/jpeg,image/png,image/svg+xml"
          onChange={onChangerImage}
          className="mt-1 w-full text-xs text-gray-300 file:mr-2 file:rounded file:border-0 file:bg-industriel-600 file:px-2 file:py-1.5 file:text-xs file:text-white hover:file:bg-accent-bleu"
        />
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
          Équipements ({donnees.equipements.length})
        </h3>
        <EquipementList onEdit={(id) => onEditEquipement(donnees.equipements.find((e) => e.id === id) ?? null)} />
        <p className="mt-2 text-xs italic text-gray-400">
          Astuce : cliquez sur l'image pour placer un nouvel équipement.
        </p>
      </div>

      <button
        type="button"
        onClick={confirmerReset}
        className="mt-auto rounded-lg bg-industriel-600 px-3 py-2 text-xs hover:bg-red-600"
      >
        Réinitialiser avec les données d'exemple
      </button>
    </aside>
  )
}
