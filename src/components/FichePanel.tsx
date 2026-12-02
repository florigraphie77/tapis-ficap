/**
 * FichePanel : panneau latéral droit affichant la fiche technique complète
 * de l'équipement sélectionné (50 % de l'écran, plein écran sur mobile),
 * avec les boutons d'ouverture / téléchargement du PDF.
 */

import type { Equipement } from '../types'

interface Props {
  equipement: Equipement
  onClose: () => void
}

function formaterDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export default function FichePanel({ equipement, onClose }: Props) {
  const ouvrirPdf = () => {
    window.open(equipement.pdfData, '_blank', 'noopener,noreferrer')
  }

  return (
    <aside
      className="flex h-full w-full flex-col overflow-y-auto border-l border-industriel-600 bg-industriel-800 text-gray-100 shadow-2xl md:w-1/2 lg:w-2/5 xl:w-1/3"
      role="dialog"
      aria-label={`Fiche technique ${equipement.reference}`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-industriel-600 bg-industriel-900 px-6 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent-orange">{equipement.reference}</p>
          <h2 className="mt-1 text-xl font-bold leading-snug">{equipement.designation}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche"
          className="rounded-full bg-industriel-700 px-3 py-1 text-lg leading-none hover:bg-accent-orange"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-5 px-6 py-5">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-bleu">Emplacement / zone</h3>
          <p className="mt-1 text-sm text-gray-200">{equipement.zone}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-bleu">
            Caractéristiques techniques
          </h3>
          <ul className="mt-2 space-y-2">
            {equipement.caracteristiques.map((c, i) => (
              <li key={i} className="rounded-md bg-industriel-700/60 px-3 py-2 text-sm">
                <span className="font-semibold text-gray-300">{c.cle} : </span>
                <span className="text-gray-100">{c.valeur}</span>
              </li>
            ))}
            {equipement.caracteristiques.length === 0 && (
              <li className="text-sm italic text-gray-400">Aucune caractéristique renseignée.</li>
            )}
          </ul>
        </div>

        <p className="text-xs text-gray-400">Dernière mise à jour : {formaterDate(equipement.dateMaj)}</p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={ouvrirPdf}
            className="flex-1 rounded-lg bg-accent-bleu px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Ouvrir le PDF
          </button>
          <a
            href={equipement.pdfData}
            download={equipement.pdfNom}
            className="flex-1 rounded-lg bg-accent-orange px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
          >
            Télécharger le PDF
          </a>
        </div>
        <p className="text-xs text-gray-400">Fichier : {equipement.pdfNom}</p>
      </div>
    </aside>
  )
}
