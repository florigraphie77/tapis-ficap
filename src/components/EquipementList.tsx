/**
 * EquipementList : barre latérale du mode édition listant tous les
 * équipements, avec actions d'édition et de suppression.
 */

import { useApp } from '../context/AppContext'
import { equipementsService } from '../services/equipementsService'

interface Props {
  onEdit: (equipementId: string) => void
}

export default function EquipementList({ onEdit }: Props) {
  const { donnees, enregistrerDonnees } = useApp()

  const supprimer = (equipementId: string) => {
    const equipement = donnees.equipements.find((e) => e.id === equipementId)
    if (!equipement) return
    if (window.confirm(`Supprimer la fiche ${equipement.reference} et tous ses hotspots ?`)) {
      enregistrerDonnees(equipementsService.supprimerEquipement(donnees, equipementId))
    }
  }

  return (
    <ul className="flex flex-col gap-2">
      {donnees.equipements.map((e) => (
        <li
          key={e.id}
          className="flex items-center justify-between gap-2 rounded-lg bg-industriel-700/70 px-3 py-2"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-accent-orange">{e.reference}</p>
            <p className="truncate text-xs text-gray-300">{e.designation}</p>
          </div>
          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              onClick={() => onEdit(e.id)}
              aria-label={`Éditer ${e.reference}`}
              className="rounded bg-industriel-600 px-2 py-1 text-xs hover:bg-accent-bleu"
            >
              ✎
            </button>
            <button
              type="button"
              onClick={() => supprimer(e.id)}
              aria-label={`Supprimer ${e.reference}`}
              className="rounded bg-industriel-600 px-2 py-1 text-xs hover:bg-red-600"
            >
              🗑
            </button>
          </div>
        </li>
      ))}
      {donnees.equipements.length === 0 && (
        <li className="text-sm italic text-gray-400">Aucun équipement. Cliquez sur l'image pour en ajouter un.</li>
      )}
    </ul>
  )
}
