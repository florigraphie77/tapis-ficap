/**
 * EquipementForm : formulaire modal d'édition d'une fiche équipement
 * (référence, désignation, zone, caractéristiques clé/valeur dynamiques,
 * contenu du PDF, upload du PDF). Utilisé pour créer ou modifier.
 */

import { useState, type ChangeEvent } from 'react'
import { genererPdfDataUrl } from '../services/pdfService'
import type { Caracteristique, Equipement } from '../types'

interface Props {
  /** Équipement existant à éditer, ou null pour une création */
  equipementInitial: Equipement | null
  onSave: (equipement: Equipement) => void
  onClose: () => void
}

function equipementVide(): Equipement {
  return {
    id: '',
    reference: '',
    designation: '',
    zone: '',
    caracteristiques: [],
    pdfNom: 'fiche.pdf',
    pdfData: '',
    dateMaj: new Date().toISOString().slice(0, 10),
    contenuPdf: [],
  }
}

export default function EquipementForm({ equipementInitial, onSave, onClose }: Props) {
  const [form, setForm] = useState<Equipement>(() => equipementInitial ?? equipementVide())
  const [contenuTexte, setContenuTexte] = useState<string>((equipementInitial?.contenuPdf ?? []).join('\n'))

  const setChamp = <K extends keyof Equipement>(cle: K, valeur: Equipement[K]) => {
    setForm((f) => ({ ...f, [cle]: valeur }))
  }

  const setCaractéristique = (index: number, cle: keyof Caracteristique, valeur: string) => {
    setForm((f) => ({
      ...f,
      caracteristiques: f.caracteristiques.map((c, i) => (i === index ? { ...c, [cle]: valeur } : c)),
    }))
  }

  const ajouterCaractéristique = () => {
    setForm((f) => ({ ...f, caracteristiques: [...f.caracteristiques, { cle: '', valeur: '' }] }))
  }

  const supprimerCaractéristique = (index: number) => {
    setForm((f) => ({ ...f, caracteristiques: f.caracteristiques.filter((_, i) => i !== index) }))
  }

  /** Upload d'un PDF : lu en data URL pour rester 100 % autonome. */
  const onFichierPdf = (e: ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0]
    if (!fichier) return
    const lecteur = new FileReader()
    lecteur.onload = () => {
      setForm((f) => ({ ...f, pdfNom: fichier.name, pdfData: String(lecteur.result) }))
    }
    lecteur.readAsDataURL(fichier)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const lignes = contenuTexte.split('\n').map((l) => l.trim()).filter(Boolean)
    const final: Equipement = {
      ...form,
      contenuPdf: lignes,
      dateMaj: new Date().toISOString().slice(0, 10),
      // Régénère le PDF si aucun fichier n'a été uploadé manuellement
      pdfData: form.pdfData || genererPdfDataUrl(`${form.reference} – ${form.designation}`, lignes),
      pdfNom: form.pdfNom || `${form.reference || 'fiche'}.pdf`,
    }
    onSave(final)
  }

  const label = 'block text-xs font-semibold uppercase tracking-wide text-gray-400'
  const champ = 'mt-1 w-full rounded-md border border-industriel-600 bg-industriel-900 px-3 py-2 text-sm text-gray-100 focus:border-accent-bleu focus:outline-none'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-industriel-800 p-6 text-gray-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Formulaire équipement"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{equipementInitial ? `Éditer ${equipementInitial.reference}` : 'Nouvel équipement'}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="rounded bg-industriel-700 px-2 py-1 hover:bg-red-600">
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="f-ref">Référence</label>
              <input id="f-ref" required className={champ} value={form.reference} onChange={(e) => setChamp('reference', e.target.value)} />
            </div>
            <div>
              <label className={label} htmlFor="f-zone">Emplacement / zone</label>
              <input id="f-zone" required className={champ} value={form.zone} onChange={(e) => setChamp('zone', e.target.value)} />
            </div>
          </div>

          <div>
            <label className={label} htmlFor="f-designation">Désignation</label>
            <input id="f-designation" required className={champ} value={form.designation} onChange={(e) => setChamp('designation', e.target.value)} />
          </div>

          <fieldset>
            <legend className={label}>Caractéristiques techniques (clé / valeur)</legend>
            <div className="mt-2 flex flex-col gap-2">
              {form.caracteristiques.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    aria-label={`Clé ${i + 1}`}
                    className={champ}
                    placeholder="Clé (ex. Puissance)"
                    value={c.cle}
                    onChange={(e) => setCaractéristique(i, 'cle', e.target.value)}
                  />
                  <input
                    aria-label={`Valeur ${i + 1}`}
                    className={champ}
                    placeholder="Valeur (ex. 5,5 kW)"
                    value={c.valeur}
                    onChange={(e) => setCaractéristique(i, 'valeur', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => supprimerCaractéristique(i)}
                    aria-label="Supprimer la ligne"
                    className="rounded bg-industriel-600 px-2 py-2 text-xs hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={ajouterCaractéristique}
                className="self-start rounded bg-industriel-600 px-3 py-1.5 text-sm hover:bg-accent-bleu"
              >
                + Ajouter une caractéristique
              </button>
            </div>
          </fieldset>

          <div>
            <label className={label} htmlFor="f-contenu">Contenu textuel du PDF (une ligne par entrée)</label>
            <textarea
              id="f-contenu"
              rows={5}
              className={champ}
              value={contenuTexte}
              onChange={(e) => setContenuTexte(e.target.value)}
            />
          </div>

          <div>
            <label className={label} htmlFor="f-pdf">Fichier PDF (upload, stocké en data URL)</label>
            <input id="f-pdf" type="file" accept="application/pdf" onChange={onFichierPdf} className="mt-1 w-full text-sm text-gray-300 file:mr-3 file:rounded file:border-0 file:bg-industriel-600 file:px-3 file:py-1.5 file:text-sm file:text-white hover:file:bg-accent-bleu" />
            {form.pdfNom && <p className="mt-1 text-xs text-gray-400">PDF actuel : {form.pdfNom}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg bg-industriel-600 px-4 py-2 text-sm hover:bg-industriel-700">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-accent-orange px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
