/**
 * TapisViewer : affiche l'image de la vue active en plein écran avec
 * zoom (molette) et déplacement (glisser-déposer), et positionne les
 * hotspots en pourcentage de l'image.
 *
 * En mode édition, un clic sur l'image déclenche `onClicImage` avec
 * les coordonnées en pourcentage (création d'un hotspot).
 */

import { useCallback, useRef, useState, type MouseEvent, type WheelEvent } from 'react'
import { useApp } from '../context/AppContext'
import type { Hotspot, Vue } from '../types'

interface Props {
  vue: Vue
  /** Appelé avec les coordonnées (%) d'un clic sur l'image en mode édition */
  onClicImage?: (x: number, y: number) => void
  /** Appelé quand on clique sur un hotspot en mode édition */
  onClicHotspotEdition?: (hotspot: Hotspot) => void
  /** Appelé quand on clique sur le fond de l'image en mode consultation */
  onClicFond?: () => void
}

const ZOOM_MIN = 1
const ZOOM_MAX = 6

export default function TapisViewer({ vue, onClicImage, onClicHotspotEdition, onClicFond }: Props) {
  const { modeEdition, hotspotActifId, ouvrirFiche } = useApp()
  const conteneurRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  const [decalage, setDecalage] = useState({ x: 0, y: 0 })
  const dragRef = useRef<{ actif: boolean; x: number; y: number; decalageX: number; decalageY: number }>({
    actif: false,
    x: 0,
    y: 0,
    decalageX: 0,
    decalageY: 0,
  })

  /** Zoom centré sur le curseur de la souris. */
  const onWheel = useCallback(
    (e: WheelEvent<HTMLDivElement>) => {
      e.preventDefault()
      const conteneur = conteneurRef.current
      if (!conteneur) return
      const rect = conteneur.getBoundingClientRect()
      const facteur = e.deltaY < 0 ? 1.15 : 1 / 1.15
      const nouveauZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom * facteur))
      if (nouveauZoom === zoom) return
      // Ajuste le décalage pour que le point sous le curseur reste fixe
      const px = e.clientX - rect.left - decalage.x
      const py = e.clientY - rect.top - decalage.y
      const k = nouveauZoom / zoom
      setDecalage({ x: decalage.x - px * (k - 1), y: decalage.y - py * (k - 1) })
      setZoom(nouveauZoom)
    },
    [zoom, decalage],
  )

  const onMouseDown = useCallback((e: MouseEvent<HTMLDivElement>) => {
    dragRef.current = { actif: true, x: e.clientX, y: e.clientY, decalageX: decalage.x, decalageY: decalage.y }
  }, [decalage])

  const onMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.actif) return
    setDecalage({
      x: drag.decalageX + (e.clientX - drag.x),
      y: drag.decalageY + (e.clientY - drag.y),
    })
  }, [])

  const onMouseUp = useCallback(() => {
    dragRef.current.actif = false
  }, [])

  /** Clic sur le fond de l'image : en édition, crée un hotspot ; sinon ferme la fiche ouverte. */
  const clicFond = (e: MouseEvent<HTMLDivElement>) => {
    if (modeEdition) {
      if (!onClicImage) return
      const cible = e.currentTarget.querySelector('[data-zone-image]') as HTMLElement | null
      if (!cible) return
      const rect = cible.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      if (x >= 0 && x <= 100 && y >= 0 && y <= 100) onClicImage(x, y)
    } else {
      onClicFond?.()
    }
  }

  const reinitialiserVue = () => {
    setZoom(1)
    setDecalage({ x: 0, y: 0 })
  }

  const clicHotspot = (e: MouseEvent<HTMLButtonElement>, hotspot: Hotspot) => {
    e.stopPropagation()
    if (modeEdition) {
      onClicHotspotEdition?.(hotspot)
      return
    }
    ouvrirFiche(hotspot)
  }

  return (
    <div
      ref={conteneurRef}
      className="relative h-full w-full overflow-hidden bg-industriel-900 select-none"
      style={{ cursor: modeEdition ? 'crosshair' : dragRef.current.actif ? 'grabbing' : 'grab' }}
      onWheel={onWheel}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onClick={clicFond}
    >
      {/* Zone transformée : image + hotspots se déplacent/zoomment ensemble */}
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          transform: `translate(-50%, -50%) translate(${decalage.x}px, ${decalage.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <div data-zone-image className="relative" style={{ width: 'min(90vw, 1100px)' }}>
          <img
            src={vue.image}
            alt={vue.nom}
            draggable={false}
            className="block w-full rounded-lg border border-industriel-600 shadow-2xl"
          />
          {vue.hotspots.map((hotspot, index) => {
            const actif = hotspot.id === hotspotActifId
            return (
              <button
                key={hotspot.id}
                type="button"
                aria-label={`Ouvrir la fiche ${index + 1}`}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-lg transition-all duration-200 hover:scale-125 ${
                  actif
                    ? 'bg-accent-orange ring-4 ring-accent-orange/40'
                    : 'bg-accent-bleu hover:bg-accent-orange'
                }`}
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                onClick={(e) => clicHotspot(e, hotspot)}
              >
                {index + 1}
              </button>
            )
          })}
        </div>
      </div>

      {/* Barre d'outils de zoom */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-industriel-800/90 px-3 py-2 text-white shadow-lg">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(ZOOM_MIN, z / 1.3))}
          className="rounded bg-industriel-700 px-2 py-1 hover:bg-industriel-600"
          aria-label="Dézoomer"
        >
          −
        </button>
        <span className="w-14 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(ZOOM_MAX, z * 1.3))}
          className="rounded bg-industriel-700 px-2 py-1 hover:bg-industriel-600"
          aria-label="Zoomer"
        >
          +
        </button>
        <button
          type="button"
          onClick={reinitialiserVue}
          className="ml-1 rounded bg-accent-bleu px-2 py-1 text-sm hover:opacity-80"
        >
          Recentrer
        </button>
      </div>

      {modeEdition && (
        <div className="absolute left-4 top-4 rounded-lg bg-accent-orange/90 px-3 py-2 text-sm font-semibold text-white shadow-lg">
          Mode édition : cliquez sur l'image pour ajouter un hotspot
        </div>
      )}
    </div>
  )
}
