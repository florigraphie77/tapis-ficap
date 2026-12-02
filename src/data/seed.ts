/**
 * Données de départ de l'application.
 *
 * Les fiches sont extraites du gabarit FICAP « Gabarit_FICAP_Montagne.pptx » :
 * références réelles (familles TR / EL / GA / AC), désignations et
 * caractéristiques issues des diapositives. Les PDF sont générés
 * automatiquement à partir de ce contenu textuel.
 *
 * Les coordonnées des hotspots (x, y en %) ont été relevées sur les
 * visuels fournis : INSTALATION.png (vue par défaut), TAPIS.png et
 * GALERIE FUNVISIO.png.
 */

import type { DonneesInstallation, Equipement } from '../types'
import { genererPdfDataUrl } from '../services/pdfService'

let compteur = 0
function id(prefixe: string): string {
  compteur += 1
  return `${prefixe}-${Date.now().toString(36)}-${compteur}`
}

/** Fabrique un équipement et génère son PDF à partir de son contenu textuel. */
function fiche(
  reference: string,
  designation: string,
  zone: string,
  caracteristiques: Array<[string, string]>,
  contenuPdf: string[],
): Equipement {
  const titre = `${reference} – ${designation}`
  return {
    id: id('eq'),
    reference,
    designation,
    zone,
    caracteristiques: caracteristiques.map(([cle, valeur]) => ({ cle, valeur })),
    pdfNom: `${reference.replace(/[^A-Za-z0-9]+/g, '_')}.pdf`,
    pdfData: genererPdfDataUrl(titre, contenuPdf),
    dateMaj: '2025-11-03',
    contenuPdf,
  }
}

export function donneesExemple(): DonneesInstallation {
  compteur = 0

  const equipements: Equipement[] = [
    fiche(
      'TR4.3',
      "ÉLÉMENT D'ENTRAÎNEMENT",
      'Gare de débarquement (sommet du tapis)',
      [
        ['Châssis', 'Acier robuste et rigide'],
        ['Tambour', "Revêtu caoutchouc technique, adhérence permanente"],
        ['Arbre', 'Dimensionné avec coefficient de sécurité 6'],
        ['Paliers', 'Appliqués haute qualité, oscillants'],
        ['Rouleau de contrainte', "Arc d'enroulement > 200°"],
        ['Nettoyage', 'Brosse et racleur inox au tambour de contrainte'],
        ['Fabrication', 'Sew Usocome – Ficap, France'],
      ],
      [
        "ÉLÉMENT D'ENTRAÎNEMENT",
        'Châssis acier robuste et rigide.',
        "Tambour d'entraînement revêtu caoutchouc technique, adhérence permanente.",
        'Arbre dimensionné avec coefficient de sécurité 6.',
        'Paliers appliqués haute qualité, oscillants.',
        "Rouleau de contrainte pour arc d'enroulement > 200°.",
        'Brosse et racleur inox positionnés au tambour de contrainte.',
        'Garantit un démarrage doux sans à-coups.',
        'Fabrication : Sew Usocome – Ficap, France.',
      ],
    ),
    fiche(
      'TR12.1',
      'BANDE TRANSPORTEUSE MOVE UP®',
      'Partie courante (toute la longueur du tapis)',
      [
        ['Type', 'Rough Top'],
        ['Carcasse', 'Textile'],
        ['Nombre de plis', '3 renforcés'],
        ['Épaisseur', '7 mm'],
        ['Usage', 'Transport en pente ≤ 15%'],
        ['Adhérence', 'Surface Rough Top / Winter grip (conditions hivernales)'],
      ],
      [
        'BANDE TRANSPORTEUSE MOVE UP®',
        'Conçue pour assurer le transport en pente des usagers sur tapis roulant.',
        'Surface Rough Top : excellente adhérence pour une progression stable et sécurisée',
        'dans les conditions hivernales.',
        'Type : Rough Top – Carcasse : textile – Nombre de plis : 3 renforcés',
        'Épaisseur : 7 mm – Pour pentes ≤ 15% – Option Winter grip.',
      ],
    ),
    fiche(
      'TR10.2',
      'TROTTOIRS LATÉRAUX',
      'Parties latérales de la partie courante',
      [
        ['Matériau', 'Bois traité classe 4, épaisseur 50 mm'],
        ['Surface', 'Antidérapante'],
        ['Fixation', 'Solidaire de la structure métallique'],
        ["Température d'utilisation", '-20 °C à +60 °C'],
        ['Environnement', 'Intérieur / Extérieur'],
        ['Maintenance', 'Nettoyage à l\u2019eau, contrôle périodique recommandé'],
      ],
      [
        'TROTTOIRS LATÉRAUX',
        'Parties latérales de part et d\u2019autre de la partie courante équipées de',
        'trottoirs en bois traité d\u2019une épaisseur de 50 mm.',
        'Sécurité des opérateurs : accès et circulation facilités de chaque côté du convoyeur.',
        'Bois traité classe 4 : résistance à l\u2019humidité, aux champignons et aux insectes.',
        'Surface antidérapante : meilleure adhérence pour les interventions et la maintenance.',
        'Conditions d\u2019utilisation : -20 °C à +60 °C, intérieur / extérieur.',
      ],
    ),
    fiche(
      'EL1.1',
      'ARMOIRE DE COMMANDE FUNSTART',
      'Sommet du tapis, au niveau du débarquement',
      [
        ['Alimentation', '400 V triphasé + T, 50 Hz'],
        ['Interrupteur', 'À commande latérale'],
        ['Pilotage', 'Variateur de vitesse pour la bande'],
        ['Comptage', 'Compteur horaire'],
        ['Dimensions', '800 x 600 x 400 mm (H x L x P)'],
        ['Arrêt d\u2019urgence', 'Bouton coup de poing, distance d\u2019arrêt max. 20 cm'],
        ['Sécurité', 'Trappe de sécurité, trappe de secours, rupture de bande, capteur de chute'],
      ],
      [
        'ARMOIRE DE COMMANDE FUNSTART',
        'Installée au sommet du tapis au niveau du débarquement.',
        'Elle assure le fonctionnement sécurisé de l\u2019installation et le pilotage de la bande.',
        'Équipements : interrupteur à commande latérale 400 V triphasé + T 50 Hz,',
        'variateur de vitesse, compteur horaire.',
        'Dimensions : 800 x 600 x 400 mm (H x L x P).',
        'Marche/arrêt de service ; arrêt de sécurité par bouton coup de poing',
        '(distance d\u2019arrêt maximale de 20 cm).',
        'Gestion de la trappe de sécurité, de la trappe de secours et de la rupture de bande.',
        'Voyants de marche et de défauts localisés.',
      ],
    ),
    fiche(
      'EL3',
      'BOÎTIER DE COMMANDE AVAL',
      "Gare d'embarquement (poteau ou arche de la galerie)",
      [
        ['Fonction', "Marche et arrêt de service en gare d'embarquement"],
        ['Boutons', 'MARCHE (vert) et ARRÊT (rouge)'],
        ['Autorisation', 'Sélecteur à clef M/AS'],
        ['Fixation', 'Sur poteau ou sur arche de la galerie'],
        ['Pré-requis', 'Fonction sélectionnée au poste de commandes principal'],
      ],
      [
        'BOÎTIER DE COMMANDE AVAL',
        "Commande la marche et l'arrêt de service de l'installation depuis un boîtier",
        "situé à l'embarquement, après sélection de cette fonction au poste de commandes principal.",
        'Boîtier avec boutons MARCHE (vert) et ARRÊT (rouge), sélecteur à clef M/AS.',
        'Fixation sur poteau ou sur arche de la galerie, accès ergonomique pour l\u2019opérateur.',
        'Conception robuste et adaptée aux environnements extérieurs.',
      ],
    ),
    fiche(
      'EL4',
      'POSTE DE COMMANDE DÉPORTÉE',
      'À distance du débarquement (autre local)',
      [
        ['Fonction', "Commande à distance de l'installation"],
        ['Boîtier', 'Tôle avec visualisations de défaut et de fonction'],
        ['Commandes', 'Arrêt de sécurité, arrêt de service, marche, réarmement'],
        ['Pré-requis', 'Commande déportée sélectionnée à l\u2019armoire principale'],
      ],
      [
        'POSTE DE COMMANDE DÉPORTÉE',
        "Permet de commander l'installation depuis un endroit autre que le débarquement,",
        "après sélection de la commande déportée à l'armoire principale.",
        'Boîtier en tôle : visualisations de défaut et de fonction, bouton d\u2019arrêt de sécurité,',
        'bouton d\u2019arrêt de service, commutateur de marche, commutateur de réarmement,',
        'commande de fermeture de la trappe de secours si elle est effective.',
        'Conception, fabrication et mise en œuvre : Seirel, France.',
      ],
    ),
    fiche(
      'AC2.1',
      'BROSSE DE NETTOYAGE DE LA BANDE TRANSPORTEUSE',
      'Gare de débarquement, avant le tambour de contrainte',
      [
        ['Type', 'Brosse de type balai, fixe et réglable'],
        ['Position', 'Avant le tambour de contrainte, face porteuse de la bande'],
        ['Réglage', "Ajustement au plus près de la face porteuse de la bande"],
      ],
      [
        'BROSSE DE NETTOYAGE DE LA BANDE TRANSPORTEUSE',
        'Au niveau de la gare de débarquement, un système nettoie la surface porteuse',
        'de la bande transporteuse en contact avec l\u2019usager.',
        'Brosse de type balai, positionnée avant le tambour de contrainte,',
        'réglable pour s\u2019ajuster au mieux à la face porteuse de la bande.',
      ],
    ),
    fiche(
      'AC5.1',
      "AIDE À L'EMBARQUEMENT (MAIN COURANTE MOTORISÉE)",
      "Gare d'embarquement",
      [
        ['Motorisation', 'Transmission par chaîne'],
        ['Structure', 'Acier haute résistance'],
        ['Constitution', "Roues d'entraînement et de renvoi, système de tension et de guidage"],
        ['Protection', 'Carters de protection intérieurs et extérieurs'],
        ['Norme', 'Conception selon EN 115 (sécurité des trottoirs roulants)'],
      ],
      [
        "AIDE À L'EMBARQUEMENT – MAIN COURANTE MOTORISÉE",
        "Facilite l'embarquement et le débarquement des passagers sur les tapis roulants.",
        'Mouvement continu, fluide et synchronisé avec le tapis.',
        'Motorisation avec transmission par chaîne ; structure acier haute résistance ;',
        'roues d\u2019entraînement et de renvoi ; système de tension et de guidage ;',
        'carters de protection intérieurs et extérieurs.',
        'Conception élaborée sur la base de la norme EN 115.',
      ],
    ),
    fiche(
      'AC9.1',
      'SYSTÈME DE VIDÉO SURVEILLANCE (CAMÉRA FIXE ORIENTABLE)',
      'Point rentrant, ligne et sortie frontale',
      [
        ['Caméra', 'Fixe orientable'],
        ['Visualisation', 'Sphère de 10 cm au point rentrant, la ligne et la sortie frontale'],
        ['Pilotage', "Orientation et zoom via l'écran tactile de l'opérateur"],
        ['Conformité', 'Visualisation conforme à la réglementation'],
      ],
      [
        'SYSTÈME DE VIDÉO SURVEILLANCE – CAMÉRA FIXE ORIENTABLE',
        'Visualise, conformément à la réglementation, une sphère de 10 centimètres',
        'au niveau du point rentrant, ainsi que la ligne et la sortie frontale.',
        'Associé au redémarrage à distance depuis un poste de commande déporté,',
        'il permet une visualisation complète de l\u2019installation.',
        "L'opérateur commande l'orientation et le zoom des caméras via l'écran tactile.",
      ],
    ),
    fiche(
      'GA1.1',
      'GALERIE DE PROTECTION FUNVISIO® 270',
      'Couverture de toute la ligne du tapis',
      [
        ['Structure', 'Acier galvanisé à chaud, arches aluminium extrudé cintré finition mat'],
        ['Fixation', 'Rapide par sabots de maintien'],
        ['Vitrage', 'Polycarbonate traité anti-UV, ép. 4 mm'],
        ['Dimensions', 'Largeur 2 m, longueur 6,5 m'],
        ['Platelage', 'Caillebotis acier + caoutchouc articulé 20 mm avec verrou'],
        ['Sous-bassement', 'Tôleries formant une plinthe continue de chaque côté'],
        ['Fabrication', 'FICAP, France'],
      ],
      [
        'GALERIE DE PROTECTION FUNVISIO® 270',
        'Éléments porteurs en acier galvanisé à chaud ; arche en profil aluminium extrudé',
        'et cintré, finition mat ; fixation rapide par sabots de maintien.',
        'Vitrage en polycarbonate traité anti-UV, épaisseur 4 mm, largeur 2 m, longueur 6,5 m.',
        'Platelage : sol en caillebotis acier recouvert de caillebotis caoutchouc articulé',
        'de 20 mm, avec verrou de maintien.',
        'Sous-bassement : tôlerie support extérieure et tôleries intérieures formant une',
        'plinthe continue de chaque côté. Conception, fabrication et assemblage : FICAP, France.',
      ],
    ),
    fiche(
      'GA3',
      'HABILLAGE SOMMITAL DE LA GALERIE DE PROTECTION',
      'Sommet de la galerie de protection',
      [
        ['Équipement', 'Film technique monté en atelier sur la structure sommitale'],
        ['Dimensions', 'Sur-mesure'],
        ['Effet', 'Réduit les rayons directs du soleil, diminue la température intérieure'],
        ['Résistance', 'Film résistant aux UV et aux intempéries'],
        ['Entretien', 'Minimal pour une durabilité optimale'],
      ],
      [
        'HABILLAGE SOMMITAL DE LA GALERIE DE PROTECTION',
        'Le sommet de la galerie de protection est couvert d\u2019un film mis en place en atelier.',
        'Il réduit les rayons directs du soleil, diminue la température intérieure',
        'et crée de l\u2019ombre pour les usagers.',
        'Film technique résistant aux UV et aux intempéries, sur-mesure, entretien minimal.',
      ],
    ),
  ]

  const parReference = (ref: string): string => {
    const eq = equipements.find((e) => e.reference === ref)
    if (!eq) throw new Error(`Référence inconnue dans le seed : ${ref}`)
    return eq.id
  }

  const hotspot = (equipementId: string, x: number, y: number) => ({
    id: id('hs'),
    equipementId,
    x,
    y,
  })

  return {
    vues: [
      {
        id: 'vue-installation',
        nom: 'Installation (vue latérale)',
        image: '/images/installation.png',
        description: "Vue latérale schématique de l'installation FUNBELT : gares d'embarquement et de débarquement, partie courante, couverture FUNVISIO® et poste de commandes.",
        hotspots: [
          hotspot(parReference('EL3'), 8, 58),
          hotspot(parReference('AC5.1'), 16, 44),
          hotspot(parReference('TR12.1'), 35, 63),
          hotspot(parReference('GA1.1'), 50, 12),
          hotspot(parReference('TR4.3'), 85, 50),
          hotspot(parReference('EL1.1'), 93, 27),
        ],
      },
      {
        id: 'vue-tapis',
        nom: 'Tapis roulant (vue annotée)',
        image: '/images/tapis.png',
        description: 'Vue d\u2019ensemble du tapis roulant avec ses principaux organes : motrice, bande, tension, coffret de commande, trottoirs et retour.',
        hotspots: [
          hotspot(parReference('TR12.1'), 30, 50),
          hotspot(parReference('EL1.1'), 60, 20),
          hotspot(parReference('TR10.2'), 70, 60),
          hotspot(parReference('TR4.3'), 90, 45),
          hotspot(parReference('AC2.1'), 82, 68),
        ],
      },
      {
        id: 'vue-galerie',
        nom: 'Galerie FUNVISIO® (coupe)',
        image: '/images/galerie.png',
        description: 'Coupe de la galerie de protection FUNVISIO® : façades d\u2019entrée et de sortie, galerie et retour.',
        hotspots: [
          hotspot(parReference('GA1.1'), 70, 55),
          hotspot(parReference('GA3'), 50, 15),
          hotspot(parReference('AC9.1'), 95, 25),
        ],
      },
    ],
    equipements,
  }
}
