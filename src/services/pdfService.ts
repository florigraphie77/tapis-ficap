/**
 * Service de génération de PDF factices, 100 % autonome (aucune dépendance externe).
 *
 * Le PDF est construit "à la main" (syntaxe PDF 1.4 minimale, police Helvetica,
 * encodage WinAnsi qui couvre les accents français) puis encodé en data URL.
 * Le contenu provient du texte des fiches du gabarit (champ `contenuPdf`).
 */

const LARGEUR_PAGE = 595 // A4 en points
const HAUTEUR_PAGE = 842
const MARGE = 50
const INTERLIGNE = 14
const TAILLE_POLICE = 10
const TAILLE_TITRE = 16

/** Échappe les caractères spéciaux d'une chaîne PDF literal. */
function echapper(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

/** Découpe une ligne trop longue pour tenir dans la largeur de page. */
function decouperLigne(ligne: string, max = 92): string[] {
  if (ligne.length <= max) return [ligne]
  const morceaux: string[] = []
  let reste = ligne
  while (reste.length > max) {
    let coupe = reste.lastIndexOf(' ', max)
    if (coupe <= 0) coupe = max
    morceaux.push(reste.slice(0, coupe))
    reste = reste.slice(coupe).trimStart()
  }
  if (reste) morceaux.push(reste)
  return morceaux
}

/**
 * Génère un PDF d'une page contenant le titre et les lignes fournies,
 * et le retourne sous forme de data URL (`data:application/pdf;base64,...`).
 */
export function genererPdfDataUrl(titre: string, lignes: string[]): string {
  const lignesPdf: string[] = []
  lignesPdf.push('')
  for (const ligne of lignes) {
    for (const morceau of decouperLigne(ligne)) lignesPdf.push(morceau)
  }

  // Nombre maximal de lignes visibles sur une page A4 avec ces réglages
  const maxLignes = Math.floor((HAUTEUR_PAGE - 2 * MARGE - 40) / INTERLIGNE)
  const lignesAffichees = lignesPdf.slice(0, maxLignes)
  if (lignesPdf.length > maxLignes) lignesAffichees.push('[...]')

  const operations: string[] = []
  operations.push(`BT /F1 ${TAILLE_TITRE} Tf ${MARGE} ${HAUTEUR_PAGE - MARGE} Td (${echapper(titre)}) Tj ET`)
  operations.push(`0.96 0.45 0.08 rg ${MARGE} ${HAUTEUR_PAGE - MARGE - 8} m ${LARGEUR_PAGE - MARGE} ${HAUTEUR_PAGE - MARGE - 8} l S 0 g`)
  let y = HAUTEUR_PAGE - MARGE - 34
  for (const ligne of lignesAffichees) {
    operations.push(`BT /F1 ${TAILLE_POLICE} Tf ${MARGE} ${y} Td (${echapper(ligne)}) Tj ET`)
    y -= INTERLIGNE
  }
  const flux = operations.join('\n')

  // Construction du fichier PDF (objets + table xref)
  const objets: string[] = []
  objets.push('<< /Type /Catalog /Pages 2 0 R >>')
  objets.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  objets.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LARGEUR_PAGE} ${HAUTEUR_PAGE}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,
  )
  objets.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
  objets.push(`<< /Length ${flux.length} >>\nstream\n${flux}\nendstream`)

  let pdf = '%PDF-1.4\n'
  const offsets: number[] = []
  objets.forEach((corps, index) => {
    offsets.push(pdf.length)
    pdf += `${index + 1} 0 obj\n${corps}\nendobj\n`
  })
  const debutXref = pdf.length
  pdf += `xref\n0 ${objets.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objets.length + 1} /Root 1 0 R >>\nstartxref\n${debutXref}\n%%EOF`

  // Encodage en base64 (compatible accents Latin-1 / WinAnsi)
  const octets = new Uint8Array(pdf.length)
  for (let i = 0; i < pdf.length; i++) octets[i] = pdf.charCodeAt(i) & 0xff
  let binaire = ''
  const TAILLE_bloc = 0x8000
  for (let i = 0; i < octets.length; i += TAILLE_bloc) {
    binaire += String.fromCharCode(...octets.subarray(i, i + TAILLE_bloc))
  }
  return `data:application/pdf;base64,${btoa(binaire)}`
}
