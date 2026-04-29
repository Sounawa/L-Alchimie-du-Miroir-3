// Static search index for the L'Alchimie du Miroir book
// Built at compile time from all section content

export interface SearchEntry {
  sectionId: string;
  sectionTitle: string;
  type: 'title' | 'subtitle' | 'arabic' | 'body' | 'quote' | 'glossary';
  text: string;         // full text for matching
  displayText: string;  // shorter text for display in results
  arabicText?: string;  // original Arabic text (if applicable)
}

const searchIndex: SearchEntry[] = [
  // ─── Cover Page ───
  {
    sectionId: 'cover',
    sectionTitle: 'Couverture',
    type: 'title',
    text: "L'Alchimie du Miroir — Niveau Trois : Maîtrise",
    displayText: "L'Alchimie du Miroir",
  },
  {
    sectionId: 'cover',
    sectionTitle: 'Couverture',
    type: 'body',
    text: "Un guide interactif pour approfondir votre parcours spirituel à travers le Fana intensif, les Noms Divins, le Dhikr du cœur, les états spirituels et la pratique nocturne.",
    displayText: "Guide interactif de spiritualité — Fana, Noms Divins, Dhikr, états spirituels, pratique nocturne",
  },
  {
    sectionId: 'cover',
    sectionTitle: 'Couverture',
    type: 'body',
    text: "Ce guide est réservé aux pratiquants ayant complété les Niveaux 1 et 2.",
    displayText: "Réservé aux pratiquants des Niveaux 1 et 2",
  },

  // ─── Avertissement ───
  {
    sectionId: 'avertissement',
    sectionTitle: 'Avertissement Préalable',
    type: 'title',
    text: "Avertissement Préalable — Conditions Préalables Requises",
    displayText: "Avertissement Préalable",
  },
  {
    sectionId: 'avertissement',
    sectionTitle: 'Avertissement Préalable',
    type: 'subtitle',
    text: "Conditions à remplir",
    displayText: "Conditions à remplir",
  },
  {
    sectionId: 'avertissement',
    sectionTitle: 'Avertissement Préalable',
    type: 'body',
    text: "Avoir complété avec succès le Niveau 1 (Fondations) et le Niveau 2 (Pratiques). Pratiquer régulièrement la Salat et avoir une discipline spirituelle établie. Avoir un guide spirituel (murshid) ou un enseignant qualifié.",
    displayText: "Conditions : Niveau 1 & 2, Salat régulière, guide spirituel (murshid)",
  },
  {
    sectionId: 'avertissement',
    sectionTitle: 'Avertissement Préalable',
    type: 'subtitle',
    text: "Table d'Auto-Évaluation",
    displayText: "Table d'Auto-Évaluation",
  },

  // ─── Sommaire ───
  {
    sectionId: 'sommaire',
    sectionTitle: 'Sommaire',
    type: 'title',
    text: "Sommaire — Table des matières du Niveau 3",
    displayText: "Sommaire",
  },

  // ─── Introduction ───
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'title',
    text: "Introduction — Le Chemin de la Maîtrise",
    displayText: "Introduction",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'quote',
    text: "Celui qui connaît son âme connaît son Seigneur. Et celui qui connaît son Seigneur, son âme se dissout en Lui.",
    displayText: "« Celui qui connaît son âme connaît son Seigneur. » — Sagesse soufie",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'subtitle',
    text: "Les Cinq Piliers du Niveau 3",
    displayText: "Les Cinq Piliers du Niveau 3",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "Le Point Noir : Fana intensif — la dissolution de l'ego dans la contemplation profonde du Divin.",
    displayText: "Point Noir — Fana intensif, dissolution de l'ego",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "Les Noms Divins : Asmāʾ ul-Ḥusnā — invoquer les attributs de Dieu pour transformer le cœur.",
    displayText: "Noms Divins — Asmāʾ ul-Ḥusnā, transformation du cœur",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "Dhikr du Cœur — La récitation silencieuse qui résonne dans chaque fibre de l'être.",
    displayText: "Dhikr du Cœur — récitation silencieuse",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "États Spirituels : Jadhb, Wajd, Sukr — naviguer les états supérieurs de la conscience.",
    displayText: "États Spirituels — Jadhb, Wajd, Sukr",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "Qiyām al-Layl — La prière nocturne, l'heure où les cieux s'ouvrent aux cœurs sincères.",
    displayText: "Qiyām al-Layl — prière nocturne",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'subtitle',
    text: "Principes Fondamentaux",
    displayText: "Principes Fondamentaux",
  },
  {
    sectionId: 'introduction',
    sectionTitle: 'Introduction — Le Chemin de la Maîtrise',
    type: 'body',
    text: "La sincérité (ikhlāṣ) est la fondation de toute pratique. La patience (ṣabr) est l'épée du croyant. La gratitude (shukr) ouvre la porte à des états plus élevés. L'humilité (tawāḍuʿ) protège des pièges de l'ego. La constance (murāwala) est plus noble que l'intensité occasionnelle.",
    displayText: "Ikhlāṣ, ṣabr, shukr, tawāḍuʿ, murāwala — principes fondamentaux",
  },

  // ─── Part A.1 — Point Noir ───
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'title',
    text: "Partie A.1 — Le Point Noir : Fana Intensif",
    displayText: "Le Point Noir : Fana Intensif",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'arabic',
    text: "Tout ce qui se trouve sur elle est périssable. Seul subsiste le Visage de ton Seigneur, plein de majesté et de noblesse. Coran 55:26-27",
    displayText: "« Tout est périssable. Seul subsiste le Visage de ton Seigneur. » — Coran 55:26-27",
    arabicText: "كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'quote',
    text: "Le Point Noir est l'espace entre deux pensées — le vide sacré où l'ego se dissout et où la lumière divine pénètre.",
    displayText: "Le Point Noir — l'espace entre deux pensées, le vide sacré",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'subtitle',
    text: "Technique du Fana Intensif",
    displayText: "Technique du Fana Intensif",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'body',
    text: "Asseyez-vous dans l'obscurité totale. Fermez les yeux et visualisez un point noir infiniment profond au centre de votre conscience. Commencez par répéter silencieusement « Allāh » avec chaque expiration naturelle.",
    displayText: "Obscurité totale, point noir, répétition d'Allāh",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'subtitle',
    text: "Signes du Fana",
    displayText: "Signes du Fana — positifs et négatifs",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'body',
    text: "Signes positifs : sensation de légèreté et d'expansion, perte de la notion du temps, pleine conscience sans effort, amour et compassion spontanés, renouvellement de la foi (īmān).",
    displayText: "Signes positifs du Fana : légèreté, perte du temps, compassion, īmān",
  },
  {
    sectionId: 'point-noir',
    sectionTitle: 'Partie A.1 — Le Point Noir : Fana Intensif',
    type: 'subtitle',
    text: "Niveau 1 vs Niveau 3 : Comparaison",
    displayText: "Comparaison Niveau 1 vs Niveau 3 — Point Noir",
  },

  // ─── Part A.2 — Noms Divins ───
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'title',
    text: "Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā",
    displayText: "Les Noms Divins — Asmāʾ ul-Ḥusnā",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'arabic',
    text: "C'est à Allah qu'appartiennent les plus beaux noms. Invoquez-Le par eux. Coran 7:180",
    displayText: "« Les plus beaux noms appartiennent à Allah. Invoquez-Le par eux. » — Coran 7:180",
    arabicText: "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Groupe 1 : Les Noms de la Miséricorde",
    displayText: "Noms de la Miséricorde",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Ar-Raḥmān (Le Tout-Miséricordieux), Ar-Raḥīm (Le Très-Miséricordieux), Al-Ghafūr (Le Pardonneur), At-Tawwāb (Celui qui accueille le repentir), Al-ʿAfūww (Le Clément)",
    displayText: "Ar-Raḥmān, Ar-Raḥīm, Al-Ghafūr, At-Tawwāb, Al-ʿAfūww",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Inversion : Ar-Raḥmān. Si votre défaut est la dureté du cœur, invoquez Ar-Raḥmān 100 fois après chaque prière.",
    displayText: "Inversion Ar-Raḥmān — 100 fois après chaque prière contre la dureté du cœur",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'arabic',
    text: "Ô Allah, Ô Très-Miséricordieux, fais-moi miséricorde par Ta miséricorde.",
    displayText: "Munājāt de Miséricorde — prière personnelle",
    arabicText: "اللَّهُمَّ يَا رَحْمَنُ ارْحَمْنِي بِرَحْمَتِكَ",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Groupe 2 : Les Noms de la Puissance",
    displayText: "Noms de la Puissance",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Al-Qawī (Le Fort), Al-ʿAzīz (Le Tout-Puissant), Al-Mutakabbir (Le Suprême), Al-Jabbār (Le Dominateur), Al-Ḥakīm (Le Sage)",
    displayText: "Al-Qawī, Al-ʿAzīz, Al-Mutakabbir, Al-Jabbār, Al-Ḥakīm",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Inversion : Al-ʿAzīz. Si vous vous sentez faible ou impuissant, invoquez Al-ʿAzīz.",
    displayText: "Inversion Al-ʿAzīz — contre la faiblesse et l'impuissance",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Groupe 3 : Les Noms de la Connaissance",
    displayText: "Noms de la Connaissance",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Al-ʿAlīm (L'Omniscient), Al-Khabīr (Le Bien-Informé), Ash-Shahīd (Le Témoin), Al-Ḥaqq (La Vérité), An-Nūr (La Lumière)",
    displayText: "Al-ʿAlīm, Al-Khabīr, Ash-Shahīd, Al-Ḥaqq, An-Nūr",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Groupe 4 : Les Noms de la Suffisance",
    displayText: "Noms de la Suffisance",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Al-Kāfī (Celui qui suffit), Al-Mughnī (Celui qui enrichit), Al-Wakīl (Le Défenseur), Ar-Razzāq (Le Pourvoyeur), Al-Wāsiʿ (L'Immense)",
    displayText: "Al-Kāfī, Al-Mughnī, Al-Wakīl, Ar-Razzāq, Al-Wāsiʿ",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'arabic',
    text: "Et quiconque place sa confiance en Allah, Il lui suffit. Coran 65:3",
    displayText: "« Quiconque place sa confiance en Allah, Il lui suffit. » — Coran 65:3",
    arabicText: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Groupe 5 : Les Noms de la Beauté",
    displayText: "Noms de la Beauté",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'body',
    text: "Al-Jamīl (Le Beau), Al-Ḥamīd (Le Digne de louange), Al-Walī (Le Protecteur), Al-Wadūd (Le Plein d'amour), Al-Barr (Le Bienfaisant)",
    displayText: "Al-Jamīl, Al-Ḥamīd, Al-Walī, Al-Wadūd, Al-Barr",
  },
  {
    sectionId: 'noms-divins',
    sectionTitle: 'Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā',
    type: 'subtitle',
    text: "Exercice : Inversion par les Noms Divins",
    displayText: "Exercice — Inversion par les Noms Divins",
  },

  // ─── Part A.3 — Dhikr du Cœur ───
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'title',
    text: "Partie A.3 — Le Dhikr du Cœur",
    displayText: "Le Dhikr du Cœur",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'arabic',
    text: "N'est-ce point par le rappel d'Allah que les cœurs se tranquillisent ? Coran 13:28",
    displayText: "« Par le rappel d'Allah, les cœurs se tranquillisent. » — Coran 13:28",
    arabicText: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'subtitle',
    text: "Les Trois Niveaux du Dhikr",
    displayText: "Les Trois Niveaux du Dhikr",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'body',
    text: "Niveau 1 : Dhikr de la langue — Répétition verbale avec concentration. Niveau 2 : Dhikr du cœur — Répétition silencieuse, le cœur résonne. Niveau 3 : Dhikr de l'être — L'être tout entier devient dhikr.",
    displayText: "Dhikr langue → cœur → être — trois niveaux de progression",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'subtitle',
    text: "Technique du Dhikr du Cœur",
    displayText: "Technique du Dhikr du Cœur",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'body',
    text: "Commencez par 10 minutes de dhikr vocal (lā ilāha illā Allāh). Puis passez au dhikr subvocal. Visualisez le Nom « Allāh » s'inscrire dans votre cœur à chaque battement. Quand le cœur prend le relais, vous le sentirez vibrer.",
    displayText: "Dhikr vocal → subvocal → cœur — visualiser Allāh dans le cœur",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'subtitle',
    text: "Signes du Dhikr du Cœur",
    displayText: "Signes du Dhikr du Cœur",
  },
  {
    sectionId: 'dhikr-coeur',
    sectionTitle: 'Partie A.3 — Le Dhikr du Cœur',
    type: 'arabic',
    text: "Il n'y a de divinité qu'Allah. — La Shahada du cœur",
    displayText: "Shahada du cœur — Lā ilāha illā Allāh",
    arabicText: "لَا إِلَٰهَ إِلَّا اللَّهُ",
  },

  // ─── Part A.4 — États Spirituels ───
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'title',
    text: "Partie A.4 — Les États Spirituels",
    displayText: "Les États Spirituels (Aḥwāl)",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'quote',
    text: "Les états sont comme les vents — on ne choisit pas quand ils soufflent, mais on peut choisir comment dresser ses voiles. — Abū Saʿīd Abū al-Khayr",
    displayText: "« Les états sont comme les vents. » — Abū Saʿīd Abū al-Khayr",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'body',
    text: "Jadhb — L'Attraction Divine. Le serviteur est attiré irrésistiblement vers Dieu. Perte d'intérêt pour les occupations mondaines, désir intense de solitude et de prière.",
    displayText: "Jadhb — Attraction Divine, traction spirituelle",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'body',
    text: "Wajd — L'Extase Trouvée. Le serviteur trouve Dieu dans la profondeur de son être. Joie inexplicable, sensation de fusion.",
    displayText: "Wajd — Extase Trouvée, joie ineffable",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'body',
    text: "Sukr — L'Ivresse Spirituelle. Le serviteur est enivré par la proximité de Dieu. Confusion, paroles incohérentes, déconnexion du monde matériel.",
    displayText: "Sukr — Ivresse Spirituelle, proximité divine",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'body',
    text: "Qabḍ — La Contraction. État de contraction spirituelle où le serviteur se sent distant de Dieu. Sécheresse spirituelle, difficulté de concentration.",
    displayText: "Qabḍ — Contraction, sécheresse spirituelle, épreuve de purification",
  },
  {
    sectionId: 'etats-spirituels',
    sectionTitle: 'Partie A.4 — Les États Spirituels',
    type: 'body',
    text: "Baṣṭ — L'Expansion. Expansion de la conscience spirituelle. Facilité dans l'adoration, clarté intérieure, amour universel.",
    displayText: "Baṣṭ — Expansion, clarté, yaqīn, amour universel",
  },

  // ─── Part B.1 — Qiyām al-Layl ───
  {
    sectionId: 'qiyam-al-layl',
    sectionTitle: 'Partie B.1 — Qiyām al-Layl : Les Fondations',
    type: 'title',
    text: "Partie B.1 — Qiyām al-Layl : Les Fondations",
    displayText: "Qiyām al-Layl — Les Fondations",
  },
  {
    sectionId: 'qiyam-al-layl',
    sectionTitle: 'Partie B.1 — Qiyām al-Layl : Les Fondations',
    type: 'arabic',
    text: "Et veille une partie de la nuit en prière surérogatoire pour toi. Coran 17:79",
    displayText: "« Veille une partie de la nuit en prière. » — Coran 17:79",
    arabicText: "وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَّكَ",
  },
  {
    sectionId: 'qiyam-al-layl',
    sectionTitle: 'Partie B.1 — Qiyām al-Layl : Les Fondations',
    type: 'body',
    text: "La meilleure prière après la prière obligatoire est la prière nocturne. Dieu descend au ciel le plus bas dans le dernier tiers de la nuit. Le silence de la nuit facilite la concentration.",
    displayText: "Meilleure prière après l'obligatoire — dernier tiers de la nuit",
  },
  {
    sectionId: 'qiyam-al-layl',
    sectionTitle: 'Partie B.1 — Qiyām al-Layl : Les Fondations',
    type: 'subtitle',
    text: "Les Meilleures Heures",
    displayText: "Les Meilleures Heures pour la prière nocturne",
  },
  {
    sectionId: 'qiyam-al-layl',
    sectionTitle: 'Partie B.1 — Qiyām al-Layl : Les Fondations',
    type: 'subtitle',
    text: "Préparations",
    displayText: "Préparations — avant le coucher et au réveil",
  },

  // ─── Part B.2 — Séance Nocturne ───
  {
    sectionId: 'seance-nocturne',
    sectionTitle: 'Partie B.2 — La Séance Nocturne Complète',
    type: 'title',
    text: "Partie B.2 — La Séance Nocturne Complète",
    displayText: "La Séance Nocturne Complète",
  },
  {
    sectionId: 'seance-nocturne',
    sectionTitle: 'Partie B.2 — La Séance Nocturne Complète',
    type: 'subtitle',
    text: "Structure de la Séance (60 min)",
    displayText: "Structure de la Séance — 60 minutes",
  },
  {
    sectionId: 'seance-nocturne',
    sectionTitle: 'Partie B.2 — La Séance Nocturne Complète',
    type: 'body',
    text: "Phase 1 : L'Ouverture (0-5 min) — Istighfār (100x), Fatiha, 2 rak'āt. Phase 2 : La Lecture (5-20 min) — Tilāwa avec tadabbur. Phase 3 : Le Point Noir (20-35 min) — Fana intensif. Phase 4 : Le Dhikr du Cœur (35-50 min) — Noms Divins, munājāt. Phase 5 : La Clôture (50-60 min) — Ṣalawāt, duʿāʾ du Witr, shukr.",
    displayText: "5 phases : Ouverture → Lecture → Point Noir → Dhikr → Clôture",
  },
  {
    sectionId: 'seance-nocturne',
    sectionTitle: 'Partie B.2 — La Séance Nocturne Complète',
    type: 'subtitle',
    text: "Session Standard vs Avancée",
    displayText: "Session Standard (30 min) vs Avancée (60 min)",
  },
  {
    sectionId: 'seance-nocturne',
    sectionTitle: 'Partie B.2 — La Séance Nocturne Complète',
    type: 'subtitle',
    text: "Variantes de Séance",
    displayText: "Variantes : Express (20 min), Équilibrée (40 min), Complète (60 min), Intensive (90 min)",
  },

  // ─── Part B.3 — Programme 40 Jours ───
  {
    sectionId: 'programme-40-jours',
    sectionTitle: 'Partie B.3 — Le Programme de 40 Jours',
    type: 'title',
    text: "Partie B.3 — Le Programme de 40 Jours",
    displayText: "Le Programme de 40 Jours",
  },
  {
    sectionId: 'programme-40-jours',
    sectionTitle: 'Partie B.3 — Le Programme de 40 Jours',
    type: 'quote',
    text: "Prenez sur vous une pratique pendant 40 jours, et elle deviendra une habitude. Prenez-la pendant 40 jours de plus, et elle deviendra votre nature. — Sagesse spirituelle",
    displayText: "« 40 jours = habitude, 80 jours = nature. » — Sagesse spirituelle",
  },
  {
    sectionId: 'programme-40-jours',
    sectionTitle: 'Partie B.3 — Le Programme de 40 Jours',
    type: 'subtitle',
    text: "Les Quatre Phases",
    displayText: "Les Quatre Phases du Programme",
  },
  {
    sectionId: 'programme-40-jours',
    sectionTitle: 'Partie B.3 — Le Programme de 40 Jours',
    type: 'body',
    text: "Phase 1 Implantation (jours 1-10) : établir le rythme nocturne, 20 minutes minimum. Phase 2 Enracinement (jours 11-20) : augmenter à 40 minutes, introduire le Point Noir. Phase 3 Croissance (jours 21-30) : session complète de 60 minutes. Phase 4 Récolte (jours 31-40) : transformation visible, évaluation.",
    displayText: "4 phases : Implantation → Enracinement → Croissance → Récolte",
  },

  // ─── Annexes — Glossaire ───
  {
    sectionId: 'annexes',
    sectionTitle: 'Annexes — Glossaire des Termes Techniques',
    type: 'title',
    text: "Annexes — Glossaire des Termes Techniques",
    displayText: "Glossaire des Termes Techniques",
  },
  ...([
    { term: 'Fana', arabic: 'فناء', def: "Extinction, dissolution de l'ego dans la contemplation de Dieu." },
    { term: 'Baqa', arabic: 'بقاء', def: "Subsistance en Dieu après le Fana." },
    { term: 'Dhikr', arabic: 'ذكر', def: "Rappel de Dieu — invocation des Noms Divins." },
    { term: 'Tadabbur', arabic: 'تدبّر', def: "Méditation sur les versets du Coran." },
    { term: 'Murshid', arabic: 'مرشد', def: "Guide spirituel qualifié." },
    { term: 'Tazkiya', arabic: 'تزكية', def: "Purification de l'âme." },
    { term: 'Muraqaba', arabic: 'مراقبة', def: "Méditation silencieuse en présence de Dieu." },
    { term: 'Munājāt', arabic: 'مناجاة', def: "Conversation intime avec Dieu." },
    { term: 'Tawakkul', arabic: 'توكل', def: "Confiance totale en Dieu." },
    { term: 'Ikhlāṣ', arabic: 'إخلاص', def: "Sincérité — agir uniquement pour la Face de Dieu." },
    { term: 'Ṣabr', arabic: 'صبر', def: "Patience face aux épreuves." },
    { term: 'Shukr', arabic: 'شكر', def: "Gratitude pour les bienfaits de Dieu." },
    { term: 'Jadhb', arabic: 'جذب', def: "Attraction divine." },
    { term: 'Wajd', arabic: 'وجد', def: "Extase spirituelle intense." },
    { term: 'Qiyām al-Layl', arabic: 'قيام الليل', def: "Prière nocturne." },
    { term: 'Ṣalawāt', arabic: 'صلوات', def: "Bénédictions sur le Prophète ﷺ." },
    { term: 'Istighfār', arabic: 'استغفار', def: "Demande de pardon à Dieu." },
  ] as const).map(item => ({
    sectionId: 'annexes' as const,
    sectionTitle: 'Annexes — Glossaire des Termes Techniques' as const,
    type: 'glossary' as const,
    text: `${item.term} — ${item.def}`,
    displayText: `${item.term} (${item.arabic}) — ${item.def}`,
    arabicText: item.arabic,
  })),

  // ─── Back Cover ───
  {
    sectionId: 'quatrieme-de-couverture',
    sectionTitle: 'Fin',
    type: 'arabic',
    text: "Seigneur, ouvre-moi ma poitrine, et facilite ma mission. Coran 20:25-26",
    displayText: "« Seigneur, ouvre-moi ma poitrine et facilite ma mission. » — Coran 20:25-26",
    arabicText: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",
  },
  {
    sectionId: 'quatrieme-de-couverture',
    sectionTitle: 'Fin',
    type: 'arabic',
    text: "Ô Allah, Tu es la Paix et de Toi vient la Paix. Béni sois-Tu, Ô Détenteur de la Majesté et de la Noblesse.",
    displayText: "« Tu es la Paix et de Toi vient la Paix. » — Duʿāʾ final",
    arabicText: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ",
  },
];

export function searchBook(query: string): SearchEntry[] {
  if (!query || query.trim().length < 2) return [];

  const normalizedQuery = query
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, ''); // remove diacritics

  const results: SearchEntry[] = [];

  for (const entry of searchIndex) {
    const normalizedText = entry.text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (normalizedText.includes(normalizedQuery)) {
      results.push(entry);
    }
  }

  return results.slice(0, 30); // cap results
}
