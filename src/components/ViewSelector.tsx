/**
 * ViewSelector : onglets permettant de basculer entre les vues
 * (installation, tapis, galerie).
 */

import { useApp } from '../context/AppContext'

export default function ViewSelector() {
  const { donnees, vueActive, setVueActive } = useApp()

  return (
    <nav className="flex flex-wrap gap-1" aria-label="Choix de la vue">
      {donnees.vues.map((vue) => (
        <button
          key={vue.id}
          type="button"
          onClick={() => setVueActive(vue.id)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            vue.id === vueActive.id
              ? 'bg-accent-orange text-white'
              : 'bg-industriel-700 text-gray-300 hover:bg-industriel-600'
          }`}
        >
          {vue.nom}
        </button>
      ))}
    </nav>
  )
}
