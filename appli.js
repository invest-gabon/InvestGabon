'use strict';
/* Invest Gabon — application. Nouvelle version : changer APP_VERSION ici, version.json et service-worker.js */
const APP_VERSION = '5.2.0';
const URL_SB = 'https://aeekehstialdzevoetny.supabase.co', CLE_SB = 'sb_publishable_Ve64dXXJ09WcT_jLBwLvHQ_7vUsPg1f';
const sb = window.supabase ? window.supabase.createClient(URL_SB, CLE_SB) : null;
const $ = id => document.getElementById(id);
const ANIME = document.documentElement.classList.contains('anime');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lire = k => { try { return JSON.parse(localStorage.getItem('ig3-' + k)); } catch { return null; } };
const garder = (k, v) => { try { v == null ? localStorage.removeItem('ig3-' + k) : localStorage.setItem('ig3-' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } };

/* ===================== TEXTES ===================== */
const T = {
  slogan: ['Trouvez le terrain. Lancez le projet.', 'Find the land. Launch the project.'],
  installer: ["Télécharger l'application", 'Download the app'], attente: ['Préparation…', 'Preparing…'], encore: ['Touchez encore pour installer', 'Tap again to install'],
  maj: ['Actualiser', 'Refresh'], majEnCours: ['Actualisation…', 'Refreshing…'], majNouvelle: ['Installer la mise à jour', 'Install the update'],
  majOk: ['Application et données à jour.', 'App and data up to date.'], majKo: ['Pas de connexion : réessayez dans un instant.', 'No connection: try again in a moment.'], majTrouvee: ['Nouvelle version trouvée, chargement…', 'New version found, loading…'],
  installee: ["Application installée. Ouvrez-la depuis l'icône Invest Gabon.", 'App installed. Open it from the Invest Gabon icon.'], compris: ["J'ai compris", 'Got it'], fermer: ['Fermer', 'Close'], ouvrirChrome: ['Ouvrir dans Chrome', 'Open in Chrome'],
  dejaT: ['Application déjà installée', 'App already installed'], dejaP: ["Ouvrez-la avec l'icône Invest Gabon.", 'Open it from the Invest Gabon icon.'],
  integre: ["Ce lien est ouvert dans WhatsApp ou Facebook, qui ne peuvent pas installer l'application.", 'This link is open inside WhatsApp or Facebook, which cannot install the app.'],
  integreA: ["Ouvrez-le dans Chrome, puis touchez de nouveau « Télécharger l'application ».", 'Open it in Chrome, then tap “Download the app” again.'], integreI: ["Ouvrez-le dans Safari, puis touchez de nouveau « Télécharger l'application ».", 'Open it in Safari, then tap “Download the app” again.'],
  creer: ['Créer un compte', 'Create account'], connecter: ['Se connecter', 'Sign in'], bienvenue: ['Repérez où lancer votre activité au Gabon', 'See where to start your business in Gabon'],
  bienvenueP: ["9 provinces, leurs chefs-lieux et leurs quartiers : vue satellite, itinéraire, population et commerces déjà présents.", 'All 9 provinces, their capitals and neighbourhoods: satellite view, route, population and existing businesses.'],
  clients: ['Clients', 'Clients'], passer: ['Toucher pour passer', 'Tap to skip'],
  tel: ['Numéro de téléphone', 'Phone number'], telMM: ['Numéro Airtel Money ou Moov Money', 'Airtel Money or Moov Money number'], telMMAide: ['Exemple : 077 12 34 56 (Airtel) ou 066 12 34 56 (Moov).', 'Example: 077 12 34 56 (Airtel) or 066 12 34 56 (Moov).'], NUMERO_MOBILE_MONEY: ['Entrez un numéro gabonais Airtel Money (07…) ou Moov Money (06…).', 'Enter a Gabonese Airtel Money (07…) or Moov Money (06…) number.'], telAide: ['Exemple : 077 12 34 56. Hors du Gabon, commencez par + et l\'indicatif du pays.', 'Example: 077 12 34 56. Outside Gabon, start with + and the country code.'], mdp: ['Mot de passe', 'Password'], mdpAide: ['8 caractères au minimum. Notez-le : il ne peut pas être renvoyé par SMS.', 'At least 8 characters. Write it down: it cannot be sent by SMS.'], voir: ['Afficher', 'Show'], cacher: ['Masquer', 'Hide'],
  accord: ["J'accepte que mon numéro serve à gérer mon compte.", 'I agree that my number is used to manage my account.'], confid: ['Lire la confidentialité', 'Read the privacy notice'],
  confidT: ['Confidentialité', 'Privacy'],
  confidP: ["<p>Responsable des données : ASAPH ÉNERGY & SERVICES, asaphservices1@gmail.com.</p><p>Nous ne demandons pas votre nom. Nous enregistrons votre numéro, votre mot de passe chiffré, la date de vos visites, les lieux consultés, vos forfaits et vos paiements déclarés. Un code tiré au hasard sur votre téléphone sert à limiter un forfait à un seul appareil. Le gestionnaire de l'application les voit pour suivre les comptes et les paiements. Il reçoit une alerte quand vous vous connectez, et la liste des connexions est effacée après 90 jours. Quand vous payez, le SMS de confirmation de l'opérateur peut contenir le nom de votre compte Mobile Money. Un nom donné lors d'une ancienne inscription reste enregistré jusqu'à la suppression du compte.</p><p>Essai gratuit : nous ne demandons ni numéro ni nom. Nous gardons une empreinte du code de votre téléphone et de votre adresse réseau pour que l'essai ne serve qu'une fois par téléphone, en invité ou avec un compte. Le compte d'invité et ses lieux consultés sont effacés 30 jours après l'essai.</p><p>L'idée d'activité que vous écrivez reste sur votre téléphone. Si vous touchez « Envoyer mon idée », le gestionnaire la reçoit avec votre numéro. L'activité et la province choisies sont envoyées à notre serveur pour trouver les zones, sans être enregistrées.</p><p>Votre position n'est pas enregistrée chez nous. Elle est envoyée à un service de calcul d'itinéraire (OSRM ou OpenStreetMap Allemagne) pour tracer la ligne bleue. Les images satellite viennent d'Esri, le plan d'OpenFreeMap et le relief d'Amazon (Terrain Tiles).</p><p>Vous pouvez supprimer votre compte et vos données à tout moment dans l'onglet Compte.</p>", '<p>Data controller: ASAPH ÉNERGY & SERVICES, asaphservices1@gmail.com.</p><p>We do not ask for your name. We store your number, your encrypted password, the dates of your visits, the places you open and the payments you declare. The app manager sees them to follow up on accounts and payments. They get an alert when you connect, and the list of connections is erased after 90 days. When you pay, the operator\'s confirmation SMS may contain the name on your Mobile Money account. A name given at an earlier sign-up is kept until the account is deleted.</p><p>Free trial: we ask for no number or name. We keep a fingerprint of your phone\'s code and network address so that the trial is used only once per phone, as a guest or with an account. The guest account and the places it opened are erased 30 days after the trial.</p><p>The business idea you write stays on your phone. If you tap “Send my idea”, the manager receives it with your number. The business type and province you choose are sent to our server to find areas, and are not stored.</p><p>We do not store your location. It is sent to a routing service (OSRM or OpenStreetMap Germany) to draw the blue line. Satellite images come from Esri, the map from OpenFreeMap and the relief from Amazon (Terrain Tiles).</p><p>You can delete your account and data at any time in the Account tab.</p>'],
  TELEPHONE_INVALIDE: ['Ce numéro n\'est pas valide. Vérifiez les chiffres.', 'This number is not valid. Check the digits.'], MOT_DE_PASSE_COURT: ['Le mot de passe doit avoir 8 caractères au minimum.', 'The password needs at least 8 characters.'], MOT_DE_PASSE_FAIBLE: ['Ce mot de passe est trop facile à deviner. Choisissez-en un autre.', 'This password is too easy to guess. Choose another one.'], ACCORD_REQUIS: ['Cochez la case pour continuer.', 'Tick the box to continue.'],
  DEJA_INSCRIT: ['Ce numéro a déjà un compte. Touchez « Se connecter ».', 'This number already has an account. Tap “Sign in”.'], TROP_ESSAIS: ['Trop d\'essais. Réessayez dans une heure.', 'Too many attempts. Try again in an hour.'], IDENTIFIANTS: ['Numéro ou mot de passe incorrect.', 'Wrong number or password.'], RESEAU: ['Pas de connexion. Vérifiez votre réseau et réessayez.', 'No connection. Check your network and try again.'], ERREUR: ['Une erreur est survenue. Réessayez dans un instant.', 'Something went wrong. Try again in a moment.'],
  gpsT: ['Activez la localisation', 'Turn on location'], gpsP: ["L'application en a besoin pour tracer l'itinéraire entre vous et le lieu choisi. Votre position n'est pas enregistrée.", 'The app needs it to draw the route between you and the place you choose. Your location is not stored.'], gpsB: ['Activer la localisation', 'Turn on location'], gpsC: ['Recherche de votre position…', 'Finding your location…'],
  gpsRefus: ['La localisation est bloquée. Dans Chrome, touchez l\'icône à gauche de l\'adresse, puis Autorisations, Position, Autoriser. Activez aussi la position du téléphone, puis réessayez.', 'Location is blocked. In Chrome, tap the icon left of the address, then Permissions, Location, Allow. Also turn on the phone\'s location, then try again.'], gpsEchec: ['Position introuvable. Activez la position du téléphone, approchez-vous d\'une fenêtre et réessayez.', 'Location not found. Turn on the phone\'s location, move near a window and try again.'],
  explorer: ['Explorer', 'Explore'], secteurs: ['Secteurs', 'Sectors'], mesLieux: ['Mes projets', 'My projects'], compte: ['Compte', 'Account'],
  chercher: ['Chercher une ville ou un quartier', 'Search a town or neighbourhood'], chefLieu: ['Chef-lieu', 'Provincial capital'], ville: ['Ville', 'Town'], quartier: ['Quartier', 'Neighbourhood'], hab: ['habitants', 'residents'], nVilles: ['villes', 'towns'], nQuartiers: ['quartiers', 'neighbourhoods'], ouvert: ['Débloqué', 'Unlocked'], enVerif: ['Paiement en vérification', 'Payment being checked'], rien: ['Aucun lieu trouvé. Essayez un autre nom.', 'No place found. Try another name.'],
  lancement: ['Période de lancement : la consultation est gratuite.', 'Launch period: access is free.'],
  infos: ['Infos', 'News'], infT: ['Infos et opportunités', 'News and opportunities'], infP: ['Sites officiels, télévisions et presse du Gabon, lus automatiquement tous les quarts d\'heure. Touchez une info pour lire la page d\'origine.', 'Official websites, TV channels and press of Gabon, read automatically every 15 minutes. Tap an item to read the original page.'], infA: ['Nouvelle information', 'New item'], infA2: ['{n} nouvelles informations', '{n} new items'], infV: ['Voir', 'View'], yactualite: ['Vie du pays', 'Country news'],
  infB: ['Chercher les nouveautés', 'Check for updates'], infC: ['Lecture des sites officiels…', 'Reading official websites…'], infL: ['Sites lus le {d}', 'Websites read on {d}'], infN: ['{n} nouvelle(s) information(s) trouvée(s).', '{n} new item(s) found.'], inf0: ['Rien de nouveau depuis la dernière lecture.', 'Nothing new since the last check.'], infKo: ['Les sites n\'ont pas pu être lus. Réessayez dans un instant.', 'The websites could not be read. Try again in a moment.'],
  infOu: ['Où voulez-vous investir ?', 'Where do you want to invest?'], infTte: ['{p} : toute la province', '{p}: whole province'], infPr: ['Province : {p}', 'Province: {p}'], infPays: ['Dans tout le Gabon', 'Across Gabon'], infEco: ['Économie locale', 'Local economy'], infRien: ['Rien de récent pour {l}.', 'Nothing recent for {l}.'], infVoir: ['Quoi lancer à {l} ?', 'What to launch in {l}?'], infAu: ['Aussi dans {n} autres sources', 'Also in {n} other sources'], infAu1: ['Aussi dans 1 autre source', 'Also in 1 other source'], infReste: ['Autres nouvelles ({n})', 'Other news ({n})'],
  yTout: ['Tout', 'All'], yterrain: ['Terrains', 'Land'], yappel: ['Appels d\'offres', 'Tenders'], yprojet: ['Projets', 'Projects'], yeconomie: ['Économie', 'Economy'], infVide: ['Aucune information pour ce choix.', 'Nothing for this choice.'], nouveau: ['Nouveau', 'New'], officielS: ['Site officiel', 'Official website'], presse: ['Presse', 'Press'], avantLe: ['Répondre avant le {d}', 'Reply before {d}'], prixCite: ['Prix cité : {p} FCFA/m²', 'Price quoted: {p} FCFA/m²'], toutesProv: ['Tout le pays', 'Whole country'], provL: ['Province', 'Province'], sourcesT: ['Sites consultés', 'Websites consulted'], sNon: ['ne répond pas en ce moment', 'not responding right now'],
  secT: ["Secteurs d'activité", 'Business sectors'], secP: ['Classés selon leur dynamique récente au Gabon, avec la source et la date.', 'Ranked by recent momentum in Gabon, with source and date.'], n5: ['Très porteur', 'Very strong'], n4: ['Porteur', 'Strong'], n3: ['Stable', 'Steady'], n2: ['En ralentissement', 'Slowing'], n1: ['En recul', 'Declining'], source: ['Source', 'Source'],
  mesVide: ['Vous n\'avez encore ouvert aucun lieu. Choisissez une ville dans Explorer.', 'You have not opened any place yet. Choose a town in Explore.'],
  retour: ['Retour', 'Back'], chargement: ['Chargement…', 'Loading…'], horsLigne: ['Sans réseau : données enregistrées sur ce téléphone.', 'Offline: data saved on this phone.'],
  trajetC: ['Calcul de l\'itinéraire…', 'Finding the route…'], trajet: ['{d} km par la route, environ {h} depuis votre position', '{d} km by road, about {h} from your location'], volOiseau: ['Environ {d} km en ligne droite. Itinéraire par la route non trouvé : vérifiez sur Google Maps.', 'About {d} km in a straight line. No road route found: check on Google Maps.'], trajetLoin: ['{d} km par la route, environ {h}, à partir de la route la plus proche (à {k} km de vous)', '{d} km by road, about {h}, from the nearest road ({k} km from you)'], trajetVille: ['{d} km par la route depuis {v}, la grande ville la plus proche de vous', '{d} km by road from {v}, the main town closest to you'], trajetIci: ['Ce lieu est à {d} km de vous.', 'This place is {d} km from you.'], trajetT: ['Temps indicatif : l\'état de la route et la pluie peuvent l\'allonger.', 'Indicative time: road condition and rain can make it longer.'], reKmR: ['{k} km par la route', '{k} km by road'], reKmV: ['{k} km en ligne droite', '{k} km in a straight line'],
  prov1: ['provisoire', 'provisional'], provP: ['Concurrence inconnue ici : la note est provisoire.', 'Competition unknown here: the score is provisional.'], deja0: ['Aucun relevé ne veut pas dire aucun concurrent.', 'No record does not mean no competitor.'], voirG: ['Vérifier sur Google Maps', 'Check on Google Maps'], manqTp: ['Activités à vérifier sur place', 'Businesses to check on site'], manqPp: ['Nos relevés sont trop peu nombreux ici pour dire que ces activités manquent. Touchez-en une pour chercher les concurrents sur Google Maps.', 'We have too few records here to say these businesses are missing. Tap one to look for competitors on Google Maps.'],
  srcEtat: ['Tarif de l\'État, le même dans tout l\'intérieur du pays. Relayé par les notaires de Port-Gentil', 'State rate, the same across the whole interior. Relayed by the notaries of Port-Gentil'], srcEtatL: ['Tarif de l\'État pour Libreville. Relayé par les notaires de Port-Gentil', 'State rate for Libreville. Relayed by the notaries of Port-Gentil'], prixNon: ['Aucun prix du marché relevé à {l} pour le moment. Demandez à la mairie ou à l\'ANUTTC.', 'No market price found in {l} yet. Ask the town hall or ANUTTC.'],
  reSans: ['Filtres retirés pour trouver « {q} ».', 'Filters removed to find “{q}”.'], tbOccV: ['À vérifier sur place', 'To check on site'], tbOccVP: ['Peu de relevés, donc concurrence inconnue : {l}.', 'Few records, so competition is unknown: {l}.'], apAbsV: ['types d\'activité sans aucun relevé ici, à vérifier sur place', 'business types with no record here, to check on site'], sansPos: ['Activez la localisation pour voir l\'itinéraire.', 'Turn on location to see the route.'], naviguer: ['Ouvrir dans Google Maps', 'Open in Google Maps'],
  popDe: ['Population, {v}', 'Population, {v}'], popInc: ['Population de la ville', 'Town population'], nonPub: ['Non disponible', 'Not available'], popProv: ['Population de la province', 'Province population'], pasQuartier: ['Le chiffre par quartier n\'est pas publié.', 'No figure is published per neighbourhood.'],
  indT: ["Indice d'opportunité", 'Opportunity index'], indP: ['Note en pourcentage, calculée avec la population de la ville (40 %), la concurrence répertoriée (35 %) et la dynamique du secteur (25 %). Ce n\'est pas une chance de réussite.', 'Score as a percentage, based on town population (40%), listed competition (35%) and sector momentum (25%). It is not a chance of success.'], deja: ['{n} répertorié(s) à moins de {r} km', '{n} listed within {r} km'], tout: ['Voir tous les secteurs', 'Show all sectors'],
  fiab: ['Fiabilité faible : seulement {n} commerces et services sont répertoriés ici sur OpenStreetMap. Vérifiez sur place avant de décider.', 'Low reliability: only {n} businesses and services are listed here on OpenStreetMap. Check on site before deciding.'], fiabOk: ['{n} commerces et services répertoriés autour de ce lieu (OpenStreetMap, 2026). La liste peut être incomplète.', '{n} businesses and services listed around this place (OpenStreetMap, 2026). The list may be incomplete.'],
  manqT: ['Activités absentes des relevés', 'Activities missing from the listings'], manqP: ['Aucun établissement répertorié à moins de {r} km. À confirmer sur le terrain.', 'No business listed within {r} km. To be confirmed on site.'], manqNon: ['Toutes les activités suivies ont au moins un établissement répertorié.', 'Every tracked activity has at least one listed business.'],  prixT: ['Prix des terrains au m²', 'Land prices per m²'], regularisation: ["Tarif de l'État", 'State rate'], officiel: ['Prix officiel', 'Official price'], ancien: ['Ancienne grille officielle', 'Older official price list'], annonce: ['Prix demandé dans {n} annonce(s)', 'Asking price in {n} listing(s)'],
  marche: ['Marché privé : de {a} à {b} FCFA/m² demandés dans {n} annonces. Le détail par quartier est dans chaque fiche.', 'Private market: {a} to {b} FCFA/m² asked in {n} listings. Details per neighbourhood are in each page.'], marcheNon: ['Pas assez d\'annonces fiables pour donner un prix du marché privé.', 'Not enough reliable listings to give a private market price.'],
  prixAvis: ['Un prix demandé n\'est pas un prix de vente. Il varie selon le titre foncier, l\'accès et la surface.', 'An asking price is not a sale price. It depends on the land title, access and size.'], toutProv: ['Toute la province', 'Whole province'],
  potT: ['Activités en vogue dans la province', 'Trending activities in the province'], potP: ['Note en pourcentage, avec les mêmes couleurs que la carte.', 'Score as a percentage, with the same colours as the map.'], potN: ['{n} répertorié(s)', '{n} listed'], potE: ['Estimation, sans relevé de commerces', 'Estimate, no business listing'], potPlus: ['Voir toutes les activités en vogue', 'Show all trending activities'], potFaible: ['À prendre avec prudence : seulement {n} établissements répertoriés dans la province.', 'Use with caution: only {n} businesses listed in the province.'], potSrc: ['Calcul Invest Gabon, 2026. Activités relevées : rareté dans la province et dynamique du secteur, sur {n} établissements OpenStreetMap. Estimations : filières connues ou population de la province, et dynamique du secteur.', 'Invest Gabon calculation, 2026. Listed activities: scarcity in the province and sector momentum, from {n} OpenStreetMap businesses. Estimates: known industries or population of the province, and sector momentum.'],
  carteT: ['Carte des opportunités', 'Opportunity map'], activite: ['Activité en vogue', 'Trending activity'], toutes: ['Toutes les activités en vogue', 'All trending activities'],
  relT: ['Le Gabon vu du ciel', 'Gabon from the sky'], relOu: ['Ma position', 'My location'], relPres: ['Le lieu le plus proche : {l}, à {k} km.', 'Nearest place: {l}, {k} km away.'], relAct: ['Choisissez une activité', 'Choose an activity'], relQ: ['Où votre activité peut-elle réussir ?', 'Where can your business succeed?'], relQP: ['Regardez le Gabon, province par province.', 'See Gabon, province by province.'],
  relN: ['Chaque province a une note en pourcentage.', 'Each province has a score as a percentage.'], relS: ['Le seuil : {s} %', 'The threshold: {s}%'], relSP: ['Au-dessus, la province est favorable. Chaque ville reste à étudier.', 'Above it, the province is favourable. Each town still needs a closer look.'], relC: ['Changez d\'activité, la carte change', 'Change the activity, the map changes'],
  relB: ['{n} provinces sur {m} atteignent le seuil', '{n} of {m} provinces reach the threshold'], relB1: ['1 province sur {m} atteint le seuil', '1 of {m} provinces reaches the threshold'], relB0: ['Aucune province n\'atteint le seuil', 'No province reaches the threshold'], relBT: ['Les {m} provinces atteignent le seuil', 'All {m} provinces reach the threshold'],
  relBP: ['{a}. En jaune, ce qui manque aux autres.', '{a}. Yellow shows what the others are missing.'], relOk: ['Seuil atteint', 'Threshold reached'], relNon: ['Ce qui manque', 'What is missing'], relNote: ['Note actuelle', 'Current score'],
  relAide: ['Touchez une province pour vous en approcher, puis une ville. Touchez le point bleu : la carte s\'agrandit jusqu\'à votre position.', 'Tap a province to get closer, then a town. Tap the blue dot: the map grows and zooms to your location.'], relRe: ['Revoir l\'animation', 'Replay'], relMoi: ['Vous êtes ici', 'You are here'],
  relP: ['Il manque {n} points pour atteindre le seuil.', '{n} points short of the threshold.'], relP1: ['Il manque 1 point pour atteindre le seuil.', '1 point short of the threshold.'], relPOk: ['Le seuil est atteint.', 'The threshold is reached.'],
  holoA: ['Province en tête : {p}. En vogue : {a}', 'Leading province: {p}. Trending: {a}'], holoP: ['Province la plus active : {n} commerces et services répertoriés. En vogue : {a}.', 'Most active province: {n} businesses and services listed. Trending: {a}.'],
  niv3: ['Bon endroit', 'Good place'], niv2: ['À étudier', 'Look closer'], niv1: ['Risqué ici', 'Risky here'], nivP3: ['Province favorable', 'Favourable province'], nivP2: ['Province moyenne', 'Average province'], nivP1: ['Province peu favorable', 'Less favourable province'], nivP0: ['Non notée', 'Not rated'], niv0: ['Non notée', 'Not rated'],
  recT: ['Recyclage : où est le plus grand besoin ?', 'Recycling: where is the need greatest?'], recS: ['{p} d\'abord, puis {q}. Part estimée des déchets du pays.', '{p} first, then {q}. Estimated share of national waste.'],
  recA: ['Estimation Invest Gabon : aucun relevé officiel par province n\'a été trouvé. Chaque habitant est supposé jeter la même quantité, donc la part suit la population du recensement 2026.', 'Invest Gabon estimate: no official figures by province were found. Each resident is assumed to throw away the same amount, so the share follows the 2026 census population.'],
  recB: ['Voir le recyclage sur la carte', 'Show recycling on the map'],
  carteP: ['Touchez une province. Zoomez pour voir les villes, puis les quartiers.', 'Tap a province. Zoom in to see towns, then neighbourhoods.'], carteA: ['La couleur d\'un lieu est celle de son verdict. Ce n\'est pas une garantie de réussite.', 'A place\'s colour is that of its verdict. It is not a guarantee of success.'],
  carteNon: ['La carte ne peut pas s\'afficher. Vérifiez votre réseau, puis actualisez. Les graphiques par province restent disponibles plus bas.', 'The map cannot be shown. Check your network, then refresh. Province charts are still available below.'],
  verts: ['{n} activités en vogue sur {m} y sont favorables.', '{n} of {m} trending activities are favourable here.'], noteP: ['{s} : {i} %', '{s}: {i}%'], voirGraphe: ['Voir le graphique', 'See the chart'], ouvrirFiche: ['Ouvrir la fiche', 'Open the page'], toutPays: ['Tout le Gabon', 'All of Gabon'],
  projT: ['Grands projets', 'Major projects'], approx: ['Position approximative.', 'Approximate location.'], voirCarte: ['Voir sur la carte', 'See on the map'],
  vue3d: ['Vue en deux ou trois dimensions', 'Two or three dimensional view'], relief: ['Relief amplifié en 3D pour mieux voir les hauteurs. En plein écran, inclinez la carte avec deux doigts.', 'Relief is exaggerated in 3D to show heights better. In full screen, tilt the map with two fingers.'],
  deuxDoigts: ['Utilisez deux doigts pour déplacer la carte', 'Use two fingers to move the map'], ctrl: ['Ctrl + molette pour zoomer', 'Ctrl + scroll to zoom'], plein: ['Plein écran', 'Full screen'], quitter: ['Quitter le plein écran', 'Exit full screen'], plus: ['Zoomer', 'Zoom in'], moins: ['Dézoomer', 'Zoom out'], plan: ['Plan', 'Map'], satellite: ['Satellite', 'Satellite'],
  filT: ['Filières de la province', 'Main industries of the province'],
  sigT: ['Projets et prix repérés', 'Projects and prices spotted'], contT: ['Contacter une administration', 'Contact an authority'], appeler: ['Appeler', 'Call'], ecrire: ['Écrire', 'Email'], situer: ['Situer', 'Locate'], chercherMairie: ['Chercher sur la carte', 'Search on the map'],
  anuttc: ["ANUTTC (urbanisme et topographie)", 'ANUTTC (town planning and surveying)'], cadastre: ['Cadastre', 'Land registry'], cadastreP: ["Service assuré par l'ANUTTC, Carrefour Boulingui, Oloumi, Libreville. Ancien standard : à essayer si le portable ne répond pas.", 'Handled by ANUTTC, Carrefour Boulingui, Oloumi, Libreville. Older switchboard: try it if the mobile number does not answer.'], ministere: ["Ministère du Logement, de l'Habitat, de l'Urbanisme et du Cadastre", 'Ministry of Housing, Urban Planning and Land Registry'], mairie: ['Mairie', 'Town hall'], mairieKm: ['Mairie répertoriée la plus proche, à {k} km. Numéro non publié.', 'Nearest listed town hall, {k} km away. Number not published.'], mairieNon: ['Aucune mairie localisée à proximité dans les relevés.', 'No town hall located nearby in the listings.'],
  pdf: ['Télécharger la fiche en PDF', 'Download as PDF'], pdfC: ['Création du PDF…', 'Creating PDF…'], pdfOk: ['PDF téléchargé.', 'PDF downloaded.'], pdfKo: ['Le PDF n\'a pas pu être créé. Vérifiez votre réseau et réessayez.', 'The PDF could not be created. Check your network and try again.'],
  chT: ['Choisir mon activité', 'Choose my business'], chP: ['Répondez à trois questions. Vos trois activités s\'affichent juste après la dernière réponse.', 'Answer three questions. Your three businesses appear right after the last answer.'],
  chQ1: ['Comment voulez-vous démarrer ?', 'How do you want to start?'], chQ2: ['Qu\'aimez-vous faire ?', 'What do you like doing?'], chQ2a: ['Choisissez une ou plusieurs réponses.', 'Choose one or more answers.'], chQ3: ['Votre nationalité', 'Your nationality'], chQ3a: ['Certains métiers sont réservés aux Gabonais. Cette réponse reste sur votre téléphone.', 'Some trades are reserved for Gabonese nationals. This answer stays on your phone.'],
  ch1: ['Seul, avec peu de matériel', 'Alone, with little equipment'], ch2: ['Petit local et outillage', 'Small premises and tools'], ch3: ['Stock, machines ou véhicule', 'Stock, machines or vehicle'], ch4: ['Bâtiment et équipe', 'Building and team'],
  chG: ['Gabonaise', 'Gabonese'], chE: ['Autre', 'Other'],
  g_vendre: ['Vendre', 'Sell'], g_cuisiner: ['Cuisiner', 'Cook'], g_cultiver: ['Cultiver, élever, pêcher', 'Farm or fish'], g_construire: ['Construire', 'Build'], g_bricoler: ['Réparer', 'Repair'], g_embellir: ['Coiffer, soigner le linge', 'Hair and clothes care'], g_accueillir: ['Accueillir', 'Host people'], g_conduire: ['Conduire', 'Drive'], g_enseigner: ['Enseigner', 'Teach'], g_ordinateur: ['Ordinateur', 'Computers'], g_soigner: ['Métier de la santé', 'Health profession'],
  chB: ['Voir mes 3 activités', 'See my 3 businesses'], chCo: ['Continuer', 'Continue'], chOub: ['Répondez à cette question pour voir vos activités.', 'Answer this question to see your businesses.'], chRes: ['Vos 3 activités pour {l}', 'Your 3 businesses for {l}'], chAu: ['Autre piste pour ce lieu, hors de vos goûts', 'Another option for this place, outside your interests'],
  chLoc: ['{i} % dans ce lieu', '{i}% in this place'], chProv: ['Estimation pour la province', 'Province-level estimate'], chSans: ['Pas encore notée ici', 'Not scored here yet'],
  chW: ['Pourquoi ici', 'Why here'], chC: ['Concurrence', 'Competition'], chCn: ['{n} établissement(s) répertorié(s) à moins de {r} km.', '{n} business(es) listed within {r} km.'], chC0: ['Aucun établissement répertorié à moins de {r} km. Il peut en exister : vérifiez sur place.', 'None listed within {r} km. Some may exist: check on site.'], chCx: ['Pas de relevé pour ce lieu. Comptez vous-même les concurrents sur place.', 'No data for this place. Count competitors yourself on site.'],
  chD: ['Par où commencer', 'Where to start'], chR: ['À surveiller', 'Watch out for'], chL: ['Règle à respecter', 'Rule to follow'], chBu: ['Budget relevé', 'Budget found'], chBn: ['Aucun chiffre fiable trouvé pour le Gabon. Demandez trois devis avant de vous lancer.', 'No reliable figure found for Gabon. Get three quotes before starting.'],
  chRet: ['Activités retirées, car réservées aux Gabonais ou limitées pour les étrangers (Conseil des ministres du 12 août 2025) : {l}.', 'Removed because reserved for Gabonese nationals or restricted for foreigners (Council of Ministers, 12 August 2025): {l}.'],
  chS: ['Pour créer et financer', 'To register and get funding'], chS1: ['Créer l\'entreprise : passez par le guichet numérique GNI de l\'ANPI-Gabon et demandez le tarif en vigueur, car les montants publiés diffèrent.', 'Register: use ANPI-Gabon\'s GNI online desk and ask for the current fee, as published amounts differ.'], chS2: ['Financer : la BCEG a annoncé en novembre 2026 un taux de 4 % pour les projets éligibles (agriculture, élevage, équipement, activités génératrices de revenus). Conditions à demander en agence.', 'Funding: in November 2026 BCEG announced a 4% rate for eligible projects (farming, livestock, equipment, income-generating activities). Ask a branch for conditions.'], chS3: ['Garantie : la SGG peut garantir une partie d\'un prêt bancaire.', 'Guarantee: SGG can guarantee part of a bank loan.'],
  chAv: ['Ces propositions aident à réfléchir. Elles ne garantissent pas un revenu : parlez à dix clients possibles sur place avant de dépenser.', 'These suggestions help you think. They do not guarantee income: talk to ten potential customers on site before spending.'],
  avert: ['Informations indicatives. Avant tout achat ou engagement, faites vérifier le terrain par l\'ANUTTC et la mairie.', 'For guidance only. Before any purchase or commitment, have the land checked by ANUTTC and the town hall.'],
  pay1: ['1. Envoyez {p} FCFA à ce numéro', '1. Send {p} FCFA to this number'], titulaire: ['Au nom de', 'Account name'], pay2: ['2. Indiquez votre paiement', '2. Tell us about your payment'], payTel: ['Numéro qui a payé', 'Number that paid'], payRef: ['Référence du SMS (facultatif)', 'SMS reference (optional)'], payRefA: ['Pas de SMS ? Laissez vide : le numéro qui a payé suffit.', 'No SMS? Leave it empty: the paying number is enough.'], paySend: ["J'ai payé, vérifier", 'I have paid, check it'],
  merciT: ['Merci pour votre paiement', 'Thank you for your payment'],
  retelecharger: ['Télécharger la facture', 'Download the invoice'], factures: ['Mes factures', 'My invoices'], factVide: ['Aucun paiement pour le moment.', 'No payment yet.'],
  facture: ['Facture', 'Invoice'], fNo: ['Numéro', 'Number'], fDate: ['Date du paiement', 'Payment date'], fVendeur: ['Vendeur', 'Seller'], fClient: ['Client', 'Customer'], fDesc: ['Description', 'Description'], fMontant: ['Montant', 'Amount'], fTotal: ['Total payé', 'Total paid'], fAcces: ['Accès à la fiche : {l}', 'Access to the page: {l}'], fMoyen: ['Moyen de paiement', 'Payment method'], fRef: ['Référence', 'Reference'], fPayeur: ['Numéro payeur', 'Paying number'], fPaye: ['PAYÉE', 'PAID'],
  fMerci: ['Merci pour votre confiance. Nous vous souhaitons une belle réussite dans votre projet au Gabon.', 'Thank you for your trust. We wish you every success with your project in Gabon.'], payRefus: ['Votre dernier paiement n\'a pas été retrouvé. Vérifiez la référence et recommencez.', 'Your last payment was not found. Check the reference and try again.'],
  REFERENCE_INVALIDE: ['La référence doit avoir 6 caractères au minimum, comme dans le SMS.', 'The reference needs at least 6 characters, as in the SMS.'], REFERENCE_DEJA_UTILISEE: ['Cette référence a déjà été utilisée.', 'This reference has already been used.'], DEJA_DECLARE: ['Un paiement est déjà déclaré pour ce lieu.', 'A payment is already declared for this place.'], TROP_EN_ATTENTE: ['Attendez la vérification de vos paiements précédents.', 'Wait for your earlier payments to be checked.'],
  gratuit: ['Exemple gratuit', 'Free example'], fT: ['Choisir un forfait', 'Choose a pass'], fP: ['Toutes les zones sont ouvertes pendant votre forfait, puis elles se verrouillent.', 'All places are open during your pass, then they lock.'], fVoir: ['Débloquer toutes les zones', 'Unlock all places'], fT1: ['Débloquer toutes les zones', 'Unlock all places'], fP1: ['{p} FCFA pour {m} d\'accès à toutes les zones. Ensuite, l\'accès se verrouille et un nouveau paiement le rouvre.', '{p} FCFA for {m} of access to all places. Access then locks, and a new payment reopens it.'],
  fLib: ['Forfait {n}', '{n} pass'], fZones: ['Toutes les zones ouvertes', 'All places open'], fPdf: ['{n} fiche(s) PDF à garder', '{n} PDF page(s) to keep'], fEx: ['Pour juger avant de payer, regardez un exemple gratuit : {l}.', 'To judge before paying, see a free example: {l}.'], fExB: ['Voir {l} gratuitement', 'See {l} for free'], fExN: ['Exemple gratuit. Les autres lieux s\'ouvrent avec un forfait.', 'Free example. Other places open with a pass.'],
  fPret: ['Votre forfait {n} est prêt', 'Your {n} pass is ready'], fPretP: ['Le chrono de {m} démarre quand vous touchez « Commencer ». Il continue même si vous fermez l\'application.', 'The {m} timer starts when you tap “Start”. It keeps running even if you close the app.'], fGo: ['Commencer', 'Start'],
  fAutre: ['Votre forfait est ouvert sur un autre téléphone', 'Your pass is open on another phone'], fAutreP: ['Un forfait fonctionne sur un seul téléphone à la fois. Vous pouvez le continuer ici : l\'autre téléphone sera verrouillé.', 'A pass works on one phone at a time. You can continue here: the other phone will be locked.'], fIci: ['Continuer ici', 'Continue here'],
  fAtt: ['Vérification de votre paiement… Votre forfait sera prêt dès sa confirmation. Le chrono ne démarre pas encore. Vous pouvez quitter cette page et revenir plus tard.', 'Checking your payment… Your pass will be ready once it is confirmed. The timer has not started. You can leave and come back later.'], fAnn: ['Je me suis trompé, recommencer', 'I made a mistake, start again'], fAnnP: ['Si vous avez déjà envoyé l\'argent, choisissez ensuite le même forfait avec le numéro qui a payé.', 'If you have already sent the money, then choose the same pass with the number that paid.'],
  fCours: ['Votre forfait est en cours', 'Your pass is running'], fCoursP: ['Toutes les zones sont ouvertes. Choisissez un lieu.', 'All places are open. Choose a place.'], fFin5: ['Il reste 5 minutes sur votre forfait.', '5 minutes left on your pass.'], fFini: ['Votre forfait est terminé. Les zones sont verrouillées. Vos fiches PDF téléchargées restent à vous.', 'Your pass has ended. Places are locked. The PDF pages you downloaded are yours.'], fResteP: ['{n} PDF', '{n} PDF'],
  fMerciP: ['Vos {p} FCFA ont bien été reçus. Votre forfait {n} est prêt, et la facture {f} se télécharge. Touchez « Commencer » quand vous voulez.', 'Your {p} FCFA have been received. Your {n} pass is ready and invoice {f} is downloading. Tap “Start” whenever you want.'], fFact: ['Forfait {n} : accès à toutes les zones pendant {m}, {k} fiche(s) PDF', '{n} pass: access to all places for {m}, {k} PDF page(s)'],
  FORFAIT_EN_COURS: ['Un forfait est déjà en cours.', 'A pass is already running.'], FORFAIT_INTROUVABLE: ['Ce forfait n\'est plus disponible sur ce téléphone.', 'This pass is no longer available on this phone.'], FORFAIT_DECLARE: ['Un paiement est déjà en cours de vérification.', 'A payment is already being checked.'], TROP_DE_TRANSFERTS: ['Ce forfait a déjà changé 3 fois de téléphone. Continuez sur le dernier téléphone utilisé.', 'This pass has already changed phones 3 times. Continue on the last phone used.'], PDF_EPUISES: ['Vous avez utilisé toutes les fiches PDF de ce forfait.', 'You have used all the PDF pages of this pass.'], PAIEMENT_INACTIF: ['Le paiement est désactivé : la consultation est gratuite.', 'Payment is off: access is free.'],
  apG: ['Offert avant de payer', 'Free before you pay'], apV: ['Ce que le forfait débloque pour {l}', 'What the pass unlocks for {l}'], apHab: ['habitants à {v}', 'inhabitants in {v}'], apHabN: ['population de ce lieu', 'population of this place'], apNiv: ['niveau d\'opportunité', 'opportunity level'], apCom: ['commerces et services répertoriés à moins de {r} km', 'businesses and services listed within {r} km'],
  apPrix: ['prix de terrain relevé(s), avec la source', 'land price(s) found, with source'], apEtat: ['tarif officiel de l\'État. Aucun prix du marché relevé ici', 'official State rate. No market price found here'], apPrixN: ['prix de terrain relevé ici pour le moment', 'land price found here so far'], apAbs: ['types d\'activité absents des relevés : découvrez lesquels', 'business types missing from our records: find out which'], apAbsI: ['Activités manquantes inconnues : aucun commerce n\'est relevé ici', 'Missing businesses unknown: none recorded here'], apAbsN: ['Tous les types d\'activité suivis sont déjà présents', 'All tracked business types are already present'],
  apNotes: ['activités notées pour ce lieu', 'businesses scored for this place'], apChoix: ['activités proposées selon vos goûts, parmi {n}', 'businesses matched to your interests, out of {n}'], apAdr: ['adresses à toucher sur la carte', 'addresses to tap on the map'], apAdrN: ['adresse relevée sur la carte ici', 'address recorded on the map here'], apCont: ['contacts officiels avec leur téléphone', 'official contacts with phone numbers'], apContM: ['contacts officiels, dont la mairie la plus proche', 'official contacts, including the nearest town hall'],
  apPeu: ['Peu de commerces sont répertoriés ici. Les notes et les manques y sont moins fiables : vérifiez sur place.', 'Few businesses are listed here. Scores and gaps are less reliable: check on site.'], apB: ['Tout débloquer : {p} FCFA pour {m}', 'Unlock everything: {p} FCFA for {m}'], apImg: ['Vue satellite de {l}', 'Satellite view of {l}'], apVer: ['Verrouillé', 'Locked'], apSrc: ['Commerces : OpenStreetMap. Image : © Esri, Maxar.', 'Businesses: OpenStreetMap. Image: © Esri, Maxar.'],
  ptsP: ['Touchez une icône pour voir le nom et la distance. Touchez une catégorie pour la masquer.', 'Tap an icon to see its name and distance. Tap a category to hide it.'], ptsMax: ['Les {n} adresses les plus proches sont affichées.', 'The {n} nearest addresses are shown.'], ptsSans: ['Nom non relevé', 'Name not recorded'], ptsD: ['à {d} du centre du lieu', '{d} from the centre of the place'],
  c_commerce: ['Commerces', 'Shops'], c_resto: ['Restaurants, bars', 'Restaurants, bars'], c_ecole: ['Écoles', 'Schools'], c_sante: ['Santé', 'Health'], c_banque: ['Banques', 'Banks'], c_hotel: ['Hôtels', 'Hotels'], c_auto: ['Auto, carburant', 'Cars, fuel'],
  v_school: ['École', 'School'], v_college: ['Établissement d\'enseignement', 'College'], v_university: ['Université', 'University'], v_kindergarten: ['École maternelle', 'Kindergarten'], v_language_school: ['École de langues', 'Language school'], v_driving_school: ['Auto-école', 'Driving school'], v_clinic: ['Clinique, centre de santé', 'Clinic'], v_hospital: ['Hôpital', 'Hospital'], v_pharmacy: ['Pharmacie', 'Pharmacy'], v_doctors: ['Cabinet médical', 'Doctor'], v_dentist: ['Dentiste', 'Dentist'], v_bank: ['Banque', 'Bank'], v_atm: ['Distributeur de billets', 'ATM'], v_restaurant: ['Restaurant', 'Restaurant'], v_fast_food: ['Restauration rapide', 'Fast food'], v_cafe: ['Café', 'Café'], v_bar: ['Bar', 'Bar'], v_nightclub: ['Boîte de nuit', 'Nightclub'], v_hotel: ['Hôtel', 'Hotel'], v_motel: ['Motel', 'Motel'], v_guest_house: ['Maison d\'hôtes', 'Guest house'], v_hostel: ['Auberge', 'Hostel'], v_fuel: ['Station-service', 'Fuel station'], v_car_repair: ['Garage', 'Car repair'], v_tyres: ['Pneus', 'Tyres'], v_car_parts: ['Pièces auto', 'Car parts'], v_car_wash: ['Lavage auto', 'Car wash'], v_car: ['Vente de voitures', 'Car dealer'], v_marketplace: ['Marché', 'Market'], v_supermarket: ['Supermarché', 'Supermarket'], v_convenience: ['Alimentation', 'Convenience store'], v_grocery: ['Épicerie', 'Grocery'], v_bakery: ['Boulangerie', 'Bakery'], v_hardware: ['Quincaillerie', 'Hardware store'], v_hairdresser: ['Coiffure', 'Hairdresser'], v_beauty: ['Beauté', 'Beauty'], v_clothes: ['Vêtements', 'Clothes'], v_dry_cleaning: ['Pressing', 'Dry cleaning'], v_laundry: ['Laverie', 'Laundry'], v_mobile_phone: ['Téléphones', 'Mobile phones'], v_tailor: ['Couture', 'Tailor'], v_money_transfer: ['Mobile money, transfert d\'argent', 'Mobile money, transfers'], v_beverages: ['Dépôt de boissons', 'Drinks shop'], v_shoes: ['Chaussures', 'Shoes'], v_electronics: ['Électronique', 'Electronics'], v_furniture: ['Meubles', 'Furniture'], v_copyshop: ['Photocopie, impression', 'Copy shop'], v_kiosk: ['Kiosque', 'Kiosk'], ptsT: ['Relevé sur place le {j}', 'Recorded on site on {j}'],
  NOM_REQUIS: ['Écrivez le nom du commerce.', 'Enter the business name.'], TYPE_INVALIDE: ['Choisissez un type.', 'Choose a type.'], HORS_GABON: ['Cette position est hors du Gabon.', 'This position is outside Gabon.'], GPS_IMPRECIS: ['Position trop imprécise. Sortez à ciel ouvert, attendez un peu, puis réessayez.', 'Position not accurate enough. Go outside, wait a moment, then try again.'], ACCES_REFUSE: ['Réservé à l\'administrateur.', 'Administrators only.'],
  v_greengrocer: ['Fruits et légumes', 'Greengrocer'], v_butcher: ['Boucherie', 'Butcher'],
  ESSAI_COMPTE: ['Votre essai gratuit est en cours sur votre compte. Touchez « Se connecter » et entrez votre numéro.', 'Your free trial is running on your account. Tap “Sign in” and enter your number.'], esFiniC: ['Votre essai gratuit est terminé. Choisissez un forfait pour continuer.', 'Your free trial has ended. Choose a pass to continue.'],
  esDeja: ['Compte créé. L\'essai gratuit a déjà été utilisé sur ce téléphone.', 'Account created. The free trial has already been used on this phone.'],
  esOffert: ['Cadeau : toutes les zones sont ouvertes gratuitement pendant {m}.', 'A gift: all places are open for free for {m}.'],
  esRep: ['Votre essai gratuit continue sur votre compte.', 'Your free trial continues on your account.'], ouCompte7: ['Ou avec un compte, {m} gratuits aussi', 'Or with an account, also {m} free'], condE: ['Avec un compte : essai gratuit de {e} aussi, avec 1 fiche PDF. Ensuite, un forfait payant ouvre toutes les zones pendant {m}.', 'With an account: free trial for {e} too, with 1 PDF page. Then a paid pass opens all places for {m}.'], condU: ['Un seul essai par téléphone, en invité ou avec un compte.', 'One trial per phone, as a guest or with an account.'],
  esDur: ['7 jours', '7 days'], jourA: ['j', 'd'],
  invT: ['Essai gratuit de 7 jours', 'Free 7-day trial'], invP: ['Entrez en tant qu\'invité, sans numéro ni mot de passe. Toutes les zones sont ouvertes pendant {m}.', 'Enter as a guest, with no number or password. All places are open for {m}.'], invB: ['Continuer en tant qu\'invité', 'Continue as a guest'], invR: ['Reprendre mon essai gratuit', 'Resume my free trial'],
  invC: ['Un seul essai par téléphone. En continuant, vous acceptez la', 'One trial per phone. By continuing, you accept the'], invCl: ['confidentialité', 'privacy notice'], ouCompte: ['Ou avec un compte', 'Or with an account'], invite: ['Invité', 'Guest'],
  cond: ['Conditions d\'accès', 'Access terms'], cond1: ['Invité : essai gratuit de {m}, avec 1 fiche PDF.', 'Guest: free trial for {m}, with 1 PDF page.'], cond2: ['Avec un compte : une première idée est offerte, puis un forfait payant ouvre toutes les zones pendant {m}.', 'With an account: a first idea is free, then a paid pass opens all places for {m}.'], cond3: ['Rien n\'est prélevé tout seul : l\'accès se verrouille à la fin.', 'Nothing is charged automatically: access simply locks at the end.'],
  ESSAI_TERMINE: ['L\'essai gratuit a déjà été utilisé sur ce téléphone. Créez un compte pour continuer.', 'The free trial has already been used on this phone. Create an account to continue.'], LIMITE_ESSAIS_JOUR: ['Trop d\'essais gratuits depuis cette connexion aujourd\'hui. Réessayez demain ou créez un compte.', 'Too many free trials from this connection today. Try again tomorrow or create an account.'], INVITE_COMPTE: ['Créez un compte pour continuer.', 'Create an account to continue.'], APPAREIL_INVALIDE: ['Une erreur est survenue. Réessayez dans un instant.', 'Something went wrong. Try again in a moment.'],
  esFini: ['Votre essai gratuit est terminé. Créez un compte pour continuer.', 'Your free trial has ended. Create an account to continue.'], esCours: ['Votre essai gratuit est en cours', 'Your free trial is running'], es5: ['Il reste 5 minutes sur votre essai gratuit.', '5 minutes left on your free trial.'], esFinT: ['Votre essai gratuit est terminé', 'Your free trial has ended'], esFinP: ['Pour continuer, créez votre compte avec un numéro et un mot de passe. Ensuite, {p} FCFA ouvrent toutes les zones pendant {m}.', 'To continue, create your account with a number and a password. Then {p} FCFA opens all places for {m}.'], esCree: ['Créer mon compte', 'Create my account'], esCompte: ['Vous utilisez Invest Gabon en tant qu\'invité.', 'You are using Invest Gabon as a guest.'], esBienv: ['Bienvenue ! Toutes les zones sont ouvertes pendant {m}.', 'Welcome! All places are open for {m}.'], esQuitte: ['Quitter l\'essai', 'Leave the trial'],
  thClair: ['Clair', 'Light'], thSombre: ['Sombre', 'Dark'], thAuto: ['Téléphone', 'Phone'], thT: ['Affichage', 'Display'], thChange: ['Changer entre clair et sombre', 'Switch between light and dark'],
  reQ: ['Ville, quartier ou activité', 'Town, neighbourhood or business'], reT: ['Rechercher un lieu', 'Search for a place'], reAct: ['Toutes les activités', 'All businesses'], reProv: ['Toutes les provinces', 'All provinces'], reType: ['Villes et quartiers', 'Towns and neighbourhoods'], reVille: ['Villes', 'Towns'], reQuart: ['Quartiers', 'Neighbourhoods'],
  reNiv: ['Toutes les notes', 'All ratings'], reTri: ['Trier', 'Sort'], reTri1: ['Les mieux notés', 'Best rated'], reTri2: ['Les plus proches', 'Nearest'], reTri3: ['De A à Z', 'A to Z'], reN: ['{n} lieux', '{n} places'], reN1: ['1 lieu', '1 place'], reVide: ['Aucun lieu ne correspond', 'No matching place'], reVideP: ['Essayez un autre nom ou retirez les filtres.', 'Try another name or clear the filters.'], reEff: ['Effacer les filtres', 'Clear filters'], rePlus: ['Voir plus de lieux', 'Show more places'],
  reOuv: ['Ouvert', 'Open'], reGra: ['Gratuit', 'Free'], reFor: ['Avec le forfait', 'With the pass'], reAttr: ['Bon endroit pour {n} activités', 'Good place for {n} businesses'], reAttr1: ['Bon endroit pour 1 activité', 'Good place for 1 business'], reAttr0: ['{m} activités à étudier', '{m} businesses to look into'], reAttrX: ['Risqué pour toutes les activités', 'Risky for every business'], reKm: ['à {k} km', '{k} km away'],
  acAct: ['Par activité', 'By business'], acTout: ['Tout voir', 'See all'], acReco: ['Le lieu le mieux noté de chaque province', 'The best-rated place in each province'], acProv: ['Par province', 'By province'], acPour: ['pour {m}', 'for {m}'],
  baD: ['Débloquer', 'Unlock'], pas1: ['Forfait', 'Pass'], pas2: ['Paiement', 'Payment'], pas3: ['Confirmation', 'Confirmation'], paSuite: ['Continuer vers le paiement', 'Continue to payment'], paTotal: ['Total à envoyer', 'Total to send'], paDuree: ['Durée', 'Duration'], paAcces: ['Accès', 'Access'], paToutes: ['Toutes les zones', 'All places'], paPdf: ['Fiches PDF', 'PDF pages'], paFor: ['Forfait {n}', '{n} pass'],
  paFrais: ['Votre opérateur peut ajouter ses propres frais d\'envoi.', 'Your operator may add its own transfer fee.'], paEnv: ['Envoyez {p} FCFA à ce numéro', 'Send {p} FCFA to this number'], paFait: ['J\'ai envoyé l\'argent', 'I have sent the money'], paConf: ['Indiquez votre paiement', 'Tell us about your payment'], paCop: ['Copier', 'Copy'], paCopie: ['Numéro copié', 'Number copied'], paPrec: ['Revenir en arrière', 'Go back'],
  fiT: ['Suivi de votre paiement', 'Your payment status'], ofL: ['Toutes les fiches s\'ouvrent, puis se verrouillent à la fin. Rien n\'est prélevé tout seul.', 'Every page opens, then locks at the end. Nothing is charged automatically.'],
  fi1: ['Paiement déclaré', 'Payment declared'], fi2: ['Vérification en cours', 'Checking your payment'], fi3: ['Zones ouvertes', 'Places open'], fi3p: ['Vous démarrez le chrono quand vous voulez.', 'You start the timer whenever you like.'],
  somm: ['Aller à', 'Jump to'], reessayer: ['Réessayer', 'Try again'], hlT: ['Vous êtes hors ligne. Les données enregistrées restent visibles.', 'You are offline. Saved data is still available.'], mvT: ['Aucun lieu ouvert pour l\'instant', 'No open places yet'],
  tbT: ['Votre tableau de bord', 'Your dashboard'], tbOu: ['Où m\'installer ?', 'Where to set up?'], tbQuoi: ['Quoi lancer ?', 'What to start?'], tbA: ['Pour « {a} », regardez d\'abord', 'For “{a}”, look first at'], tbP: ['En province {p}, commencez par étudier', 'In {p} province, start by studying'], tbIci: ['Vous êtes en province {p}. Commencez par étudier', 'You are in {p} province. Start by studying'],
  tbTop: ['Les trois meilleurs choix', 'The three best choices'], tbEg: ['Plusieurs choix à égalité', 'Several choices tie'], tbEgP: ['{n} provinces ont la même note. Comparez-les sur place.', '{n} provinces have the same score. Compare them on site.'], tbEgA: ['{n} activités ont la même note. Comparez-les sur place.', '{n} businesses have the same score. Compare them on site.'],
  tbOcc: ['Occasion possible', 'Possible opportunity'], tbOccP: ['Aucun concurrent répertorié : {l}.', 'No listed competitor: {l}.'], tbMoins: ['Moins favorable pour l\'instant', 'Less favourable for now'], tbEst: ['Note estimée', 'Estimated score'], tbEstP: ['Aucun comptage de concurrents pour cette activité.', 'Competitors are not counted for this business.'], tbPeu: ['Données peu nombreuses', 'Limited data'], tbPeuP: ['Seulement {n} commerces et services répertoriés. Vérifiez sur place.', 'Only {n} businesses and services listed. Check on site.'],
  tbVue: ['En un coup d\'œil', 'At a glance'], tbVueP: ['{n} activités favorables sur {m}.', '{n} favourable businesses out of {m}.'], tbToutP: ['Toutes les provinces', 'All provinces'], tbToutA: ['Toutes les activités de la province', 'All businesses in the province'], tbVoir: ['Voir les lieux', 'See the places'], tbAide: ['Conseil calculé avec les notes de l\'application. Ce n\'est pas une garantie de réussite.', 'Advice computed from the app\'s scores. It does not guarantee success.'], tbChoix: ['Votre choix', 'Your choice'],
  acQ: ['Que voulez-vous faire ?', 'What do you want to do?'], acQP: ['Choisissez une réponse, l\'application vous guide en 3 étapes.', 'Pick an answer, the app guides you in 3 steps.'],
  ac1: ['J\'ai une activité', 'I have a business in mind'], ac1p: ['Trouver où l\'installer', 'Find where to set it up'], ac2: ['Je cherche une idée', 'I need an idea'], ac2p: ['Voir quoi lancer dans ma ville', 'See what to launch in my town'], ac3: ['La carte du Gabon', 'The map of Gabon'], ac3p: ['Voir les provinces et les villes', 'See the provinces and towns'],
  voirA: ['Voir aussi', 'See also'], liCarte: ['La carte du Gabon vue du ciel', 'Gabon seen from the sky'], liProv: ['Les 9 provinces', 'The 9 provinces'], liTab: ['Le tableau de bord complet', 'The full dashboard'], liIdee: ['Faire analyser mon idée', 'Have my idea analysed'], liAide: ['Comment ça marche ?', 'How does it work?'],
  guE: ['Étape {n} sur 3', 'Step {n} of 3'], guA: ['Quelle activité ?', 'Which business?'], guP: ['Quelle province ?', 'Which province?'], guP2: ['Où l\'installer ?', 'Where to set it up?'], guA2: ['Que lancer ici ?', 'What to start here?'], guL: ['Choisissez un lieu', 'Choose a place'], guLp: ['Touchez un lieu pour ouvrir sa fiche.', 'Tap a place to open its page.'], guBon: ['Les meilleurs choix', 'The best choices'], guAut: ['Voir les autres', 'Show the others'], guIci: ['Vous êtes ici', 'You are here'], guTous: ['Voir tous les lieux', 'See all places'], guCh: ['Changer', 'Change'], guOu: ['Où vous êtes : {p}', 'Where you are: {p}'],
  on1: ['Le lieu', 'Place'], on2: ['L\'activité', 'Business'], on3: ['Le terrain', 'Land'], on4: ['Les démarches', 'Next steps'], onS: ['Suivant : {n}', 'Next: {n}'], prixRien: ['Aucun prix relevé pour ce lieu. Demandez à la mairie ou à l\'ANUTTC.', 'No price found for this place. Ask the town hall or ANUTTC.'],
  aiT: ['Comment ça marche ?', 'How does it work?'], ai1: ['Choisissez', 'Choose'], ai1p: ['Dites ce que vous voulez faire. L\'application compare les lieux et donne une note en pourcentage.', 'Say what you want to do. The app compares places and gives a score as a percentage.'], ai2: ['Ouvrez un lieu', 'Open a place'], ai2p: ['Le verdict s\'affiche en grand : bon endroit, à étudier ou risqué. La carte, les prix et les contacts sont juste en dessous.', 'The verdict shows in large: good place, look closer or risky. The map, prices and contacts are just below.'], ai3: ['Débloquez si besoin', 'Unlock if needed'], ai3p: ['Toutes les zones s\'ouvrent pendant 7 jours avec l\'essai gratuit, ou pendant 24 h avec un forfait.', 'All areas open for 7 days with the free trial, or for 24 h with a pass.'], ai4: ['Gardez le PDF et vérifiez', 'Keep the PDF and check'], ai4p: ['Téléchargez la fiche, puis vérifiez sur place avant d\'acheter ou de louer.', 'Download the page, then check on site before buying or renting.'], aiN: ['Que veut dire la note ?', 'What does the score mean?'], aiNp: ['Elle tient compte de la population (40), de la concurrence (35) et du secteur (25). « Provisoire » veut dire que la concurrence est mal connue dans ce lieu.', 'It uses population (40), competition (35) and sector (25). “Provisional” means competition is poorly known there.'], aiB: ['Commencer', 'Start'],
  prDet: ['Prix et détails de la province', 'Prices and details for the province'], paOk: ['Forfait confirmé', 'Pass confirmed'],
  prT: ['Ce que vous trouvez dans Invest Gabon', 'What you find in Invest Gabon'], prG: ['Essayez gratuitement pendant 7 jours, en invité ou avec un compte. Ensuite, un forfait de 24 heures ouvre tous les lieux.', 'Try it free for 7 days, as a guest or with an account. After that, a 24-hour pass opens every place.'],
  pr1: ['Les bons endroits', 'The good places'], pr1p: ['53 villes et 196 quartiers dans les 9 provinces, de Libreville à Port-Gentil, Franceville, Oyem ou Makokou.', '53 towns and 196 neighbourhoods in all 9 provinces, from Libreville to Port-Gentil, Franceville, Oyem or Makokou.'],
  pr2: ['Le prix des terrains', 'Land prices'], pr2p: ['Les prix au m² relevés, avec leur source et leur date.', 'Prices per m² found, with their source and date.'],
  pr3: ['La concurrence', 'Competition'], pr3p: ['Les commerces déjà répertoriés autour de chaque lieu et les activités qui manquent.', 'Businesses already listed around each place and the activities that are missing.'],
  pr4: ['Votre activité', 'Your business'], pr4p: ['Trois questions, puis trois idées d\'activité adaptées au lieu.', 'Three questions, then three business ideas suited to the place.'],
  pr5: ['Les bons contacts', 'The right contacts'], pr5p: ['ANUTTC, Cadastre, ministère de l\'Habitat et mairie.', 'ANUTTC, land registry, housing ministry and town hall.'],
  mlT: ['Mentions légales', 'Legal notice'], mlE: ['Éditeur', 'Publisher'], mlH: ['Hébergement', 'Hosting'], mlHp: ['Application : GitHub Pages (GitHub, Inc., États-Unis). Comptes et données : Supabase.', 'App: GitHub Pages (GitHub, Inc., United States). Accounts and data: Supabase.'], mlP: ['Propriété intellectuelle', 'Intellectual property'],
  mlPp: ['Le nom, le logo, les textes, les analyses et le code d\'Invest Gabon ne peuvent pas être copiés, revendus ou publiés sans accord écrit de l\'éditeur. Les cartes, images satellite et données de tiers restent la propriété de leurs auteurs : OpenStreetMap, Esri, et les sources citées dans chaque fiche.', 'The name, logo, texts, analyses and code of Invest Gabon may not be copied, resold or published without the publisher\'s written consent. Maps, satellite images and third-party data belong to their authors: OpenStreetMap, Esri and the sources named on each page.'],
  mlC: ['Crédits photos', 'Photo credits'], mlCp: ['Photos recadrées, couleurs légèrement ajustées. Les versions modifiées gardent la licence de l\'original.', 'Photos cropped, colours slightly adjusted. Modified versions keep the original licence.'],
  mlR: ['Informations fournies', 'Information provided'], mlRp: ['Les notes, prix et conseils sont indicatifs et ne garantissent aucun revenu. Faites vérifier tout terrain par l\'ANUTTC et la mairie avant de vous engager.', 'Scores, prices and advice are for guidance and guarantee no income. Have any land checked by ANUTTC and the town hall before committing.'], editePar: ['Édité par', 'Published by'], fEncaisse: ['Encaissé sur', 'Paid to'],
  deconnexion: ['Se déconnecter', 'Sign out'], supprimer: ['Supprimer mon compte', 'Delete my account'], supprimerQ: ['Votre compte, vos forfaits, vos lieux débloqués et vos paiements seront effacés. C\'est définitif.', 'Your account, passes, unlocked places and payments will be erased. This cannot be undone.'], annuler: ['Annuler', 'Cancel'], supprime: ['Compte supprimé.', 'Account deleted.'], oubli: ['Mot de passe oublié ? Contactez l\'administrateur de l\'application.', 'Forgot your password? Contact the app administrator.']
};
const ETAPES = {
  ios: [['Ouvrez cette page dans Safari.', 'Touchez le bouton Partager (carré avec une flèche).', "Touchez « Sur l'écran d'accueil », puis « Ajouter »."], ['Open this page in Safari.', 'Tap the Share button (square with an arrow).', 'Tap “Add to Home Screen”, then “Add”.']],
  samsung: [['Touchez le menu ≡ en bas à droite.', "Touchez « Ajouter la page à », puis « Écran d'accueil ».", 'Confirmez avec « Ajouter ».'], ['Tap the ≡ menu at the bottom right.', 'Tap “Add page to”, then “Home screen”.', 'Confirm with “Add”.']],
  android: [['Ouvrez cette page dans Chrome.', 'Touchez le menu ⋮ en haut à droite.', "Touchez « Ajouter à l'écran d'accueil », puis « Installer »."], ['Open this page in Chrome.', 'Tap the ⋮ menu at the top right.', 'Tap “Add to Home screen”, then “Install”.']],
  pc: [['Ouvrez cette page dans Chrome ou Edge.', "Cliquez sur l'icône d'installation dans la barre d'adresse.", 'Confirmez avec « Installer ».'], ['Open this page in Chrome or Edge.', 'Click the install icon in the address bar.', 'Confirm with “Install”.']]
};
let langue = lire('langue') === 'en' ? 1 : 0;
const t = (k, v) => { let s = T[k] ? T[k][langue] : k; if (v) for (const c in v) s = s.replaceAll('{' + c + '}', v[c]); return s; };
const nb = n => Number(n).toLocaleString(langue ? 'en-GB' : 'fr-FR');
const nomSecteur = c => { const s = secteurs.find(x => x.code === c); return s ? (langue ? s.nom_en : s.nom) : c; };
const code = e => { const m = String((e && (e.message || e)) || ''); return Object.keys(T).find(k => /^[A-Z_]{6,}$/.test(k) && m.includes(k)) || (/fetch|network|load failed|timeout/i.test(m) ? 'RESEAU' : 'ERREUR'); };

/* ===================== ÉDITEUR ===================== */
const EDITEUR = { nom: 'ASAPH ÉNERGY & SERVICES', adresse: 'Ondogo, Carrefour Désert, BP 111, Libreville, Gabon', tel: ['+241 066 66 63 23', '+241 077 17 58 24'], mail: 'asaphservices1@gmail.com', rccm: 'GA-LBV-01-2025-A10-00880', nif: '202502004766E' };
const lienTel = x => `<a class="lien" href="tel:+241${x.replace(/\D/g, '').slice(4)}">${x}</a>`;
const CREDITS = [['Baie des Rois, Libreville', 'Shirmy25', 'https://commons.wikimedia.org/wiki/File:Libreville,_Baie_des_Rois.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'], ['Parc national de la Lopé', 'FX (fxfx_d)', 'https://commons.wikimedia.org/wiki/File:Lop%C3%A9_National_Park_village_panorama.jpg', 'CC BY 2.0', 'by/2.0'], ['Bord de mer, Libreville', 'Delrick Trevor', 'https://commons.wikimedia.org/wiki/File:Boulevard_de_l%27ind%C3%A9pendance_Libreville_.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'],
  ['Bananes au marché', 'Kani Beat', 'https://commons.wikimedia.org/wiki/File:Produit_agricole_du_Gabon_26.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'], ['Voie express Acaé, Libreville', 'Shirmy25', 'https://commons.wikimedia.org/wiki/File:Voie_express_Aca%C3%A9,_Libreville.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'], ['Baie du Cap, estuaire de Libreville', 'VIGNA christian', 'https://commons.wikimedia.org/wiki/File:Baie_du_cap,_l%E2%80%99estuaire_de_Libreville_au_Gabon.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'], ['Baie des Rois la nuit', 'Shirmy25', 'https://commons.wikimedia.org/wiki/File:Baie_des_rois_Libreville.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'],
  ['Chutes de Kongou', 'Lengai101', 'https://commons.wikimedia.org/wiki/File:DIGITAL_CROSSING_-_KONGOU_03.jpg', 'CC BY-SA 3.0', 'by-sa/3.0'], ['Front de mer, Libreville', 'Shirmy25', 'https://commons.wikimedia.org/wiki/File:Libreville_frond_de_mer.jpg', 'CC BY-SA 4.0', 'by-sa/4.0'], ['Parc national de Loango', 'Kurt Dundy', 'https://commons.wikimedia.org/wiki/File:Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg', 'CC BY 3.0', 'by/3.0']];
const creditsPhotos = () => `<h3>${t('mlC')}</h3><p>${CREDITS.map(([n, a, u, l, c]) => `<a class="lien" href="${u}" target="_blank" rel="noopener">${n}</a>, ${a}, <a class="lien" href="https://creativecommons.org/licenses/${c}/deed.fr" target="_blank" rel="noopener license">${l}</a>`).join('<br>')}<br>${t('mlCp')}</p>`;
const mentionsLegales = () => dialogue(t('mlT'), `<div class="mentions"><h3>${t('mlE')}</h3><p><b>${esc(EDITEUR.nom)}</b><br>${esc(EDITEUR.adresse)}<br>RCCM : ${EDITEUR.rccm}<br>NIF : ${EDITEUR.nif}<br>${EDITEUR.tel.map(lienTel).join('<br>')}<br><a class="lien" href="mailto:${EDITEUR.mail}">${EDITEUR.mail}</a></p><h3>${t('mlH')}</h3><p>${t('mlHp')}</p><h3>${t('mlP')}</h3><p>${t('mlPp')}</p>${creditsPhotos()}<h3>${t('mlR')}</h3><p>${t('mlRp')}</p></div>`, [[t('fermer')]]);

/* ===================== ÉTAT ===================== */
let session = null, cat = null, secteurs = lire('secteurs') || [], position = null, onglet = 'explorer', mode = 'creer', horsLigne = false, carte = null, ficheOuverte = null, jeton = 0;
const lieu = id => cat && cat.lieux.find(l => l.id === id);

/* ===================== FORFAIT ===================== */
/* L'heure du serveur fait foi : ici, on affiche seulement le temps restant qu'il a donné. */
let forfait = null, fiches = {}, alerte5 = false, dernierPoint = 0;
const APPAREIL = (() => { let a = lire('appareil'); if (!/^[\w-]{8,64}$/.test(a || '')) { a = Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, '0')).join(''); garder('appareil', a); } return a; })();
const minutesTexte = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
const nomF = o => langue ? o.nom_en : o.nom;
const resteS = () => forfait ? Math.max(0, Math.ceil((forfait.fin - Date.now()) / 1000)) : 0;
const forfaitIci = () => !!(forfait && resteS());
function noterForfait(d) {
  dernierPoint = Date.now();
  const a = d && d.actif && d.actif.ici ? d.actif : null, avant = forfait;
  forfait = a ? { ...a, fin: Date.now() + a.reste * 1000 } : null;
  if (!a) fiches = {};
  if (a && (!avant || avant.id !== a.id)) alerte5 = a.reste <= 300;
  dessinerChrono();
}
function dessinerChrono() {
  const z = $('chrono'), s = resteS(); z.hidden = !(session && forfaitIci()); document.body.classList.toggle('avec-chrono', !z.hidden); if (z.hidden) return;
  const j = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = String(Math.floor(s / 60) % 60).padStart(2, '0'), x = String(s % 60).padStart(2, '0');
  z.classList.toggle('bientot', s <= 300);
  z.innerHTML = `<span>${forfait.essai ? esc(nomF(forfait)) : t('fLib', { n: esc(nomF(forfait)) })}</span><b>${j ? `${j} ${t('jourA')} ` : ''}${j || h ? (j ? String(h).padStart(2, '0') : h) + ':' : ''}${m}:${x}</b><span>${t('fResteP', { n: forfait.pdf })}</span>`;
}
async function pointForfait() {
  if (!session || !cat || cat.admin || !sb) return null;
  try { const { data, error } = await sb.rpc('mon_forfait', { p_appareil: APPAREIL }); if (error) return null; const avait = forfait; noterForfait(data); if (avait && !forfait) finForfait(!data.actif, avait.essai); return data; } catch { return null; }
}
function finForfait(termine, etaitEssai) {
  const essai = forfait ? forfait.essai : etaitEssai || cat && cat.invite;
  forfait = null; fiches = {}; dessinerChrono();
  if (termine) toast(t(essai ? cat && cat.invite ? 'esFini' : 'esFiniC' : 'fFini'), 8000);
  if (ficheOuverte && ficheOuverte.parForfait || ['#forfaits', '#idee'].includes(location.hash)) { ficheOuverte = null; afficher(); }
}
setInterval(() => {
  if (!forfait) return;
  const s = resteS(); if (!s) return finForfait(true);
  dessinerChrono();
  if (s <= 300 && !alerte5) { alerte5 = true; toast(t(forfait.essai ? 'es5' : 'fFin5'), 8000); }
  if (Math.abs(Date.now() - dernierPoint) > 60000 && !document.hidden) { dernierPoint = Date.now(); pointForfait(); }
}, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && forfait) pointForfait(); });

/* ===================== MESSAGES ===================== */
let minuteur;
function toast(texte, ms = 4500) { const e = $('toast'); e.textContent = texte; e.classList.add('visible'); clearTimeout(minuteur); minuteur = setTimeout(() => e.classList.remove('visible'), ms); }
function dialogue(titre, html, boutons) {
  const d = $('dialogue'), z = $('dlg-boutons');
  $('dlg-titre').textContent = titre; $('dlg-corps').innerHTML = html; z.innerHTML = '';
  boutons.forEach(([texte, action], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (i ? 'btn-secondary' : 'btn-primary'); b.textContent = texte; b.onclick = () => { d.close(); if (action) action(); }; z.appendChild(b); });
  if (!d.open) d.showModal();
}

/* ===================== AFFICHAGE ===================== */
const IC = {
  explorer: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', secteurs: '<path d="M4 20V11m6 9V5m6 15v-6m4 6H2"/>', mesLieux: '<path d="M6 3h12v18l-6-4-6 4z"/>', compte: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  loupe: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  clients: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.8-4.500 12.200-4.500 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .6 3.200 2.300 3.500 5.500"/>',
  infos: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-3 2M7.500 9h6M7.500 12.500h6M7.500 16h4"/>',
  droite: '<path d="m9 5 7 7-7 7"/>', gauche: '<path d="m15 5-7 7 7 7"/>', bas: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* ---- Briques communes : chargement, état vide, erreur avec reprise, niveau d'un lieu ---- */
const squelette = n => `<div role="status"><span class="cache">${t('chargement')}</span><span class="os t"></span>${'<span class="os"></span>'.repeat(n || 3)}</div>`;
const etatVide = (icone, titre, texte, bouton) => `<div class="etat-vide"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[icone]}</svg><h3>${titre}</h3>${texte ? `<p>${texte}</p>` : ''}${bouton || ''}</div>`;
const erreurReprise = (e, id) => `<div class="etat-vide" role="alert"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5m0 3.500v.01M3 19 12 4l9 15z"/></svg><h3>${t(code(e))}</h3><button type="button" class="btn btn-primary" id="${id}">${t('reessayer')}</button></div>`;
const niveauL = (n, texte) => `<span class="niveau-l n${n}"><i aria-hidden="true"><span></span></i>${texte}</span>`;
/* ---- Mouvements qui répondent à un geste ---- */
const RESSORT = 'cubic-bezier(.3,1.35,.5,1)', DOUX = 'cubic-bezier(.2,.8,.2,1)';
const animer = (e, images, duree, retard = 0, courbe = DOUX) => { if (ANIME && e && e.animate) e.animate(images, { duration: duree, delay: retard, easing: courbe, fill: 'backwards' }); };
/* Distances par la route entre les 9 chefs-lieux et les 53 villes (OpenStreetMap, calcul OSRM, décembre 2026) */
let routes = null; fetch('routes.json').then(r => r.json()).then(r => { routes = r; }).catch(() => {});
/** Kilomètres par la route depuis le chef-lieu le plus proche de la personne, à 40 km au plus. */
function parRoute(id) {
  if (!routes || !position) return null; const i = routes.v.indexOf(id); if (i < 0) return null; let m = null, k = 40;
  for (const c of Object.keys(routes.d)) { const l = lieu(c); if (l && l.lo != null) { const d = distance(position, { lat: +l.la, lon: +l.lo }); if (d < k) { k = d; m = l; } } }
  if (!m || m.id === id) return null; const km = routes.d[m.id][i]; return km == null ? null : { km, ville: m.n };
}
/** Fait défiler un nombre jusqu'à sa valeur. */
function compter(e, a, duree = 700) {
  const de = +e.dataset.v || 0, id = e._id = (e._id || 0) + 1, t0 = performance.now(); e.dataset.v = a; if (!ANIME) { e.textContent = nb(a); return; }
  const f = h => { if (id !== e._id || !e.isConnected) return; const k = Math.min(1, Math.max(0, (h - t0) / duree)); e.textContent = nb(Math.round(de + (a - de) * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(f); }; e.textContent = nb(de); requestAnimationFrame(f);
}
/** Redessine une liste : ce qui reste glisse à sa nouvelle place, ce qui arrive apparaît. */
function ranger(z, cle, dessiner) {
  if (!ANIME) return dessiner();
  const h = innerHeight, visible = b => b.bottom > -80 && b.top < h + 80, avant = new Map([...z.querySelectorAll(`[${cle}]`)].map(e => [e.getAttribute(cle), e.getBoundingClientRect()]).filter(x => visible(x[1])));
  dessiner(); let i = 0;
  for (const e of z.querySelectorAll(`[${cle}]`)) { const b = e.getBoundingClientRect(); if (!visible(b)) continue; const a = avant.get(e.getAttribute(cle)); if (!a) animer(e, [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], 280, 60); else if (Math.abs(a.top - b.top) > 1) animer(e, [{ transform: `translateY(${a.top - b.top}px)` }, { transform: 'none' }], 460, i * 12, RESSORT); i++; }
}
/* ---- Clair, sombre, ou comme le téléphone ---- */
const themeAuto = matchMedia('(prefers-color-scheme: dark)');
const estSombre = () => document.documentElement.dataset.theme === 'sombre';
function poserTheme() { const v = lire('theme'), s = v === 'sombre' || (v !== 'clair' && themeAuto.matches); if (s) document.documentElement.dataset.theme = 'sombre'; else delete document.documentElement.dataset.theme; document.querySelector('meta[name=theme-color]').content = s ? '#123B2C' : '#FFFFFF'; }
function changerTheme(v) { garder('theme', v === 'auto' ? null : v); poserTheme(); document.querySelectorAll('[data-th]').forEach(b => b.setAttribute('aria-pressed', b.dataset.th === (lire('theme') || 'auto'))); }
if (themeAuto.addEventListener) themeAuto.addEventListener('change', poserTheme); poserTheme();
$('btn-theme').onclick = () => changerTheme(estSombre() ? 'clair' : 'sombre');
const reseau = () => { const z = $('hors-ligne'); z.hidden = navigator.onLine !== false; z.textContent = z.hidden ? '' : t('hlT'); };
addEventListener('online', reseau); addEventListener('offline', reseau);
/* ---- Mouvement « Relief » : tout monte du sol. Les barres poussent quand elles arrivent à l'écran. ---- */
const oeil = ANIME && window.IntersectionObserver ? new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vu'); oeil.unobserve(x.target); } }), { threshold: .2 }) : null;
const observer = z => z.querySelectorAll('.cols,.jauge').forEach(e => oeil ? oeil.observe(e) : e.classList.add('vu'));
function relief() { const s = document.querySelector('.relief svg'); if (!ANIME || !s) return; s.classList.remove('dessine'); void s.getBoundingClientRect(); s.classList.add('dessine'); }
let rang = -1;
function placerRepere(n) { const o = $('onglets'); if (n === rang) return; o.style.setProperty('--n', n); if (rang >= 0 && ANIME) { o.classList.remove('saute'); void o.offsetWidth; o.classList.add('saute'); } rang = n; }
const colonnes = n => `<span class="cols" aria-hidden="true">${[1, 2, 3, 4, 5].map(j => `<i class="${j > n ? 'off' : ''}" style="--j:${j}"></i>`).join('')}</span>`;
const CADENAS = '<svg class="cadenas" viewBox="0 0 268 190" aria-hidden="true"><circle class="onde" cx="134" cy="128" r="38"/><path class="anse" d="M112 100V72a22 22 0 0 1 44 0v28"/><rect x="90" y="94" width="88" height="72" rx="14" fill="#F2C33D"/><circle cx="134" cy="124" r="8" fill="#0A2419"/><rect x="130.500" y="126" width="7" height="19" rx="3.500" fill="#0A2419"/><g class="piece"><circle cx="134" cy="110" r="32"/><text x="134" y="117">{p} F</text></g></svg>';
function poser(html, entre = true) {
  if (carte) { carte.remove(); carte = null; }
  if (relief3d) { relief3d.arreter(); relief3d = null; }
  const v = $('vue'), cle = session && cat && position ? location.hash || onglet : null, neuve = cle !== pageVue, avant = neuve && cle ? quitterPage(v) : null;
  v.innerHTML = html; v.classList.remove('entre'); const p = cle && habiller(v);
  if (neuve) { pageVue = cle; pageLe = performance.now(); venu = avant; dessous = null; document.querySelectorAll('.fantomes').forEach(e => e.remove()); if (avant) changerPage(v, avant, p); }
  if (p) { entrerPage(p, entre); if (entre) relief(); } else if (entre) { void v.offsetWidth; v.classList.add('entre'); relief(); }
  observer(v);
}
/* ---- Photo et feuille : chaque page s'ouvre sur une photo du Gabon, puis son contenu monte sur une grande feuille ---- */
let pageVue = null, pageLe = 0, venu = null, dessous = null;
function photoPage() {
  const h = location.hash, l = lieu(idLieu() || (idDossier() || [])[0]); if (l) return { Estuaire: 'v', Nyanga: 'v', 'Ogooué-Maritime': 'l', 'Ogooué-Ivindo': 'k' }[l.p] || 'f';
  if (h.startsWith('#choix/')) { const l2 = lieu(decodeURIComponent(h.slice(13))); if (h.startsWith('#choix/ville/') && l2) return { Estuaire: 'v', Nyanga: 'v', 'Ogooué-Maritime': 'l', 'Ogooué-Ivindo': 'k' }[l2.p] || 'f'; return h === '#choix/act' || h === '#choix/gabon' ? 'a' : h === '#choix/ville' ? 'f' : 'r'; }
  if (h.startsWith('#tout/')) return 'c';
  if (h) return { '#tout/carte': 'c', '#aide': 'f', '#idee': 'l', '#ajouter': 'a', '#forfaits': 'n', '#recherche': 'v' }[h] || 'v';
  return { infos: 'r', compte: 'n' }[onglet] || 'c';
}
/** Range la page déjà dessinée : le titre passe sur la photo, tout le reste sur la feuille. Les identifiants ne changent pas. */
function habiller(v) {
  if (v.querySelector('.piles,.pile-v')) return null;
  const s = photoPage(), p = document.createElement('div'), txt = document.createElement('div'), f = document.createElement('div'), ret = v.querySelector('#b-retour');
  let h = v.querySelector('.titre'); if (!h) { h = v.querySelector('.tb .bloc-t h2') || document.createElement('h2'); if (!h.textContent) h.textContent = t(location.hash === '#recherche' ? 'reT' : 'liCarte'); h.classList.add('titre'); }
  const court = e => e && e.matches('.sous') && !e.children.length && e.textContent.length < 90 ? e : null, q = court(h.nextElementSibling) || court(h.previousElementSibling);
  p.className = 'page-v p-' + s; p.innerHTML = `<div class="tete-p f-tete">${paysage(s).replace('async', 'sync')}</div>`; txt.className = 'txt'; f.className = 'f-page';
  const vide = h.parentNode; txt.append(h); if (q) { q.removeAttribute('style'); txt.append(q); } if (vide && vide.matches && vide.matches('.bloc-t') && !vide.children.length) vide.remove();
  p.firstChild.append(txt); if (ret) { ret.className = 'p-retour'; ret.setAttribute('aria-label', t('retour')); ret.innerHTML = ic('gauche'); p.firstChild.append(ret); }
  f.append(...v.childNodes); p.append(f); v.append(p); return p;
}
/** Garde une image de l'ancienne page, pour la laisser partir pendant que la nouvelle arrive. */
function quitterPage(v) {
  if (!ANIME || document.hidden || !v.firstElementChild) return null;
  const copie = e => { const r = e.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight) return null; const c = e.cloneNode(true), a = [...e.children]; [...c.children].forEach((x, i) => { if (a[i].getBoundingClientRect().top > innerHeight + 40) x.remove(); }); const de = e.querySelector('#plan,.rel-scene'), vers = c.querySelector('#plan,.rel-scene'); if (de && vers) { vers.innerHTML = ''; vers.style.cssText = `height:${de.offsetHeight}px;background:#0F2A1E;border-radius:14px`; } return { e: c, r }; };
  const g = v.querySelector('.f-tete'); return { page: !!g, tete: g && copie(g), l: [...v.querySelectorAll('.vd,.f-page,.carte-p,.pile-v>.tete-p,.pile-v>.feuille')].map(copie).filter(Boolean) };
}
function changerPage(v, a, p) {
  if (!p && !a.page) return; const H = innerHeight; // d'une pile à l'autre : jouerPile s'en charge
  fantomes(a.l.slice().reverse(), x => [{ transform: 'none' }, { transform: `translateY(${H - x.r.top + 40}px)` }], 1150, k => k * 90);
  if (a.tete && !p) fantomes([a.tete], x => [{ transform: 'none' }, { transform: `translateY(${-x.r.bottom}px)` }], 1150);
  if (a.tete && p) { a.tete.e.querySelectorAll('.p-retour').forEach(e => e.remove()); a.tete.e.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); a.tete.e.classList.add('f-avant'); a.tete.e.inert = true; a.tete.e.setAttribute('aria-hidden', 'true'); dessous = a.tete.e; }
}
/** La photo descend, la feuille monte, les lignes suivent. Si la page est redessinée en route, le mouvement continue où il en était. */
function entrerPage(p, entre) {
  if (!ANIME) return; const e = performance.now() - pageLe, d = venu ? 100 : 0, H = innerHeight, g = p.firstChild, f = p.lastChild;
  if (e < 2000) {
    if (dessous) { p.prepend(dessous); const x = dessous; setTimeout(() => x.remove(), 1700 - Math.min(e, 1600)); }
    animer(g, [{ transform: 'translateY(-101%)' }, { transform: 'none' }], 1500, d - e, LENT); animer(g.querySelector('img'), [{ transform: 'scale(1.18)' }, { transform: 'scale(1.06)' }], 2400, d + 200 - e, POSE);
    animer(g.querySelector('.txt'), [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], 1100, d + 850 - e, POSE); animer(g.querySelector('.p-retour'), [{ opacity: 0 }, { opacity: 1 }], 800, d + 1200 - e);
    animer(f, [{ transform: `translateY(${H}px)` }, { transform: 'none' }], 1450, d + 220 - e, POSE);
  }
  if (entre || e < 2000) { const de = Math.max(0, d + 650 - e), l = [...f.children].flatMap(x => x.matches('section.bloc,.partie,[role=status],.mes') && !x.querySelector(':scope>.maplibregl-map') ? [...x.children] : [x]); l.filter(x => { const b = x.getBoundingClientRect(); return b.height && b.top < H * 2; }).slice(0, 9).forEach((x, k) => animer(x, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], 1100, de + k * 90, POSE)); }
}
function afficher(entre = true) {
  document.documentElement.lang = langue ? 'en' : 'fr';
  $('tagline').textContent = $('ouv-slogan').textContent = t('slogan');
  $('ouv-passer').textContent = t('passer');
  $('lang-fr').classList.toggle('active-lang', !langue); $('lang-en').classList.toggle('active-lang', !!langue);
  $('lang-fr').setAttribute('aria-pressed', !langue); $('lang-en').setAttribute('aria-pressed', !!langue);
  $('txt-theme').textContent = t('thChange'); $('btn-theme').title = t('thChange'); document.body.classList.toggle('dedans', !!session); reseau();
  majBoutons(); dessinerChrono();
  const pret = session && cat && position;
  if (!ongletsDe().includes(onglet)) onglet = 'explorer';
  $('onglets').hidden = !pret;
  $('actions').hidden = !!(pret && (idLieu() || idDossier() || location.hash === '#recherche' || location.hash === '#forfaits' || location.hash === '#ajouter' || location.hash === '#idee' || /^#(choix|tout|aide)/.test(location.hash) || onglet !== 'explorer'));
  if (!session) return vueConnexion(entre);
  if (!cat) return poser(squelette(5), false);
  if (!position) return vueGps(entre);
  const rangAvant = rang;
  $('onglets').innerHTML = ongletsDe().map(o => `<button type="button" data-onglet="${o}" ${o === onglet && !idLieu() ? 'aria-current="page"' : ''}>${ic(o)}<span>${t(o)}</span>${o === 'infos' && nbNouv() ? `<em class="pastille">${nbNouv() > 9 ? '9+' : nbNouv()}</em>` : ''}</button>`).join('');
  $('onglets').style.setProperty('--k', ongletsDe().length); placerRepere(ongletsDe().indexOf(onglet)); $('onglets').classList.toggle('sans', !!idLieu());
  if (rangAvant >= 0 && rangAvant !== rang) { $('vue').style.setProperty('--sens', rang > rangAvant ? 1 : -1); $('onglets').querySelectorAll('[aria-current] svg *').forEach(x => { x.setAttribute('pathLength', 1); animer(x, [{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], 520, 100); }); } else $('vue').style.setProperty('--sens', 0);
  if (idLieu()) return ouvrirLieu(idLieu());
  if (location.hash === '#forfaits' && !cat.admin && cat.reglages.paiement_actif) { ficheOuverte = null; return ouvrirForfaits(); }
  if (location.hash === '#ajouter' && cat.admin) { ficheOuverte = null; return vueAjouter(); }
  if (idDossier()) { ficheOuverte = null; return vueDossier(entre); }
  if (location.hash === '#idee') return vueIdee(entre);
  if (location.hash.startsWith('#choix/')) { ficheOuverte = null; return vueChoix(entre); }
  if (location.hash.startsWith('#tout/')) { ficheOuverte = null; return vueTout(entre); }
  if (location.hash === '#aide') { ficheOuverte = null; return vueAide(entre); }
  if (location.hash === '#recherche') { ficheOuverte = null; return vueRecherche(entre); }
  ficheOuverte = null; venuInfos = '';
  ({ explorer: vueExplorer, infos: vueInfos, clients: vueClients, mesLieux: vueMesLieux, compte: vueCompte })[onglet](entre);
}
const ongletsDe = () => ['explorer', 'mesLieux', 'infos', ...(cat && cat.admin ? ['clients'] : []), 'compte'];
const idLieu = () => { const m = location.hash.match(/^#lieu=(.+)$/); return m ? decodeURIComponent(m[1]) : null; };
/* Au retour d'une fiche, la liste reprend sa place, là où on l'avait laissée. */
let ancien = location.hash; const hauteurs = {};
document.addEventListener('click', e => { if (e.target.closest('[data-lieu]')) hauteurs[location.hash] = scrollY; }, true);
addEventListener('hashchange', () => {
  const de = ancien, vers = location.hash, detail = /^#choix\/(fait|gabon)\//, retour = de.startsWith('#lieu=') && !vers.startsWith('#lieu=') || detail.test(de) && !detail.test(vers) && !vers.startsWith('#choix/act/') && !vers.startsWith('#lieu='), avant = photoPile(); ancien = vers;
  afficher(false); scrollTo(0, retour ? hauteurs[vers] || 0 : 0); jouerPile(avant);
});
const note = () => horsLigne ? `<div class="avis">${t('horsLigne')}</div>` : '';

/* ---- Connexion ---- */
function normaliser(brut) {
  const s = String(brut || '').trim(); let d = s.replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2); else if (!s.startsWith('+') && !d.startsWith('241')) { d = d.replace(/^0/, ''); return /^[1-9]\d{7}$/.test(d) ? '241' + d : null; }
  if (d.startsWith('241')) { const r = d.slice(3).replace(/^0/, ''); return /^[1-9]\d{7}$/.test(r) ? '241' + r : null; }
  return /^[1-9]\d{9,14}$/.test(d) ? d : null;
}
/** Inscription : numéro gabonais Airtel Money (07) ou Moov Money (06). La connexion accepte aussi les anciens numéros. */
const mobileMoney = tel => /^241[67]\d{7}$/.test(tel);
function vueConnexion(entre) {
  const c = mode === 'creer';
  poser(`<h2 class="titre">${t('bienvenue')}</h2><p class="sous">${t('bienvenueP')}</p>
  ${lire('essaiFini') ? '' : `<section class="carte form essai" id="essai"><h3>${t('invT')}</h3><p>${t('invP', { m: t('esDur') })}</p><button type="button" class="btn btn-primary" id="b-inv">${t(lire('essai') ? 'invR' : 'invB')}</button><p class="erreur" id="err-inv" role="alert"></p><p class="aide">${t('invC')} <button type="button" class="lien" id="confid-inv">${t('invCl')}</button>.</p></section><p class="ou"><span>${t('ouCompte7', { m: t('esDur') })}</span></p>`}
  <form class="carte form" id="f-cnx" novalidate>
    <div class="bascule"><button type="button" data-mode="creer" aria-pressed="${c}">${t('creer')}</button><button type="button" data-mode="connecter" aria-pressed="${!c}">${t('connecter')}</button></div>
    <div class="field"><label for="tel">${t(c ? 'telMM' : 'tel')}</label><input id="tel" type="${c ? 'tel' : 'text'}" inputmode="${c ? 'tel' : 'text'}" autocomplete="username" autocapitalize="none" required><p class="aide">${t(c ? 'telMMAide' : 'telAide')}</p></div>
    <div class="field"><label for="mdp">${t('mdp')}</label><input id="mdp" type="password" autocomplete="${c ? 'new-password' : 'current-password'}" required><p class="aide">${c ? t('mdpAide') + ' ' : ''}<button type="button" class="lien" id="voir-mdp">${t('voir')}</button></p></div>
    ${c ? `<label class="case"><input type="checkbox" id="accord"><span>${t('accord')} <button type="button" class="lien" id="confid">${t('confid')}</button></span></label>${conditions()}` : `<p class="aide" style="margin-bottom:14px">${t('oubli')}</p>`}
    <button class="btn btn-primary" id="b-cnx">${t(mode)}</button><p class="erreur" id="err" role="alert"></p>
  </form>${presentation()}${pied()}`, entre);
  $('b-ml').onclick = mentionsLegales;
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { const v = $('tel').value; mode = b.dataset.mode; vueConnexion(false); $('tel').value = v; });
  $('voir-mdp').onclick = () => { const m = $('mdp'), vu = m.type === 'text'; m.type = vu ? 'password' : 'text'; $('voir-mdp').textContent = t(vu ? 'voir' : 'cacher'); };
  if (c) $('confid').onclick = confidentialite;
  $('f-cnx').onsubmit = connexion;
  if ($('b-inv')) { $('b-inv').onclick = entrerInvite; $('confid-inv').onclick = confidentialite; }
}
const conditions = () => `<div class="conditions"><b>${t('cond')}</b><ul>${lire('essaiFini') ? `<li>${t('cond2', { m: '24 h' })}</li>` : `<li>${t('cond1', { m: t('esDur') })}</li><li>${t('condE', { e: t('esDur'), m: '24 h' })}</li><li>${t('condU')}</li>`}<li>${t('cond3')}</li></ul></div>`;
/** Essai gratuit : le serveur crée un compte d'invité, ouvert 24 heures sur ce téléphone et une seule fois. */
async function entrerInvite() {
  const b = $('b-inv'), z = $('err-inv'), avant = b.textContent; b.disabled = true; b.textContent = t('chargement'); z.textContent = '';
  try {
    if (!sb) throw new Error('RESEAU');
    const r = await fetch(URL_SB + '/functions/v1/invite', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CLE_SB }, body: JSON.stringify({ appareil: APPAREIL, accord: true }) });
    const j = await r.json().catch(() => ({ code: 'ERREUR' }));
    if (j.code === 'ESSAI_COMPTE') { garder('essaiFini', 1); garder('essai', null); mode = 'connecter'; vueConnexion(false); toast(t('ESSAI_COMPTE'), 9000); return; }
    if (j.code === 'ESSAI_TERMINE') { garder('essaiFini', 1); garder('essai', null); mode = 'creer'; vueConnexion(false); toast(t('ESSAI_TERMINE'), 8000); return; }
    if (j.code !== 'OK') throw new Error(j.code || 'ERREUR');
    const { data, error } = await sb.auth.signInWithPassword({ email: j.identifiant, password: j.secret }); if (error) throw new Error('ERREUR');
    garder('essai', 1); session = data.session; await demarrer(); if (session && j.nouveau) toast(t('esBienv', { m: t('esDur') }), 7000);
  } catch (x) { if ($('err-inv')) { $('err-inv').textContent = t(code(x)); $('b-inv').disabled = false; $('b-inv').textContent = avant; } }
}
/** L'invité passe à un vrai compte. */
async function versCompte() { const fini = !forfaitIci(); await sortir(); if (fini) garder('essaiFini', 1); mode = 'creer'; vueConnexion(); scrollTo(0, 0); if ($('f-cnx')) $('f-cnx').scrollIntoView({ block: 'center' }); }
const presentation = () => `<section class="presentation"><h2 class="titre">${t('prT')}</h2><dl>${[1, 2, 3, 4, 6, 5].map(i => `<div><dt>${t('pr' + i)}</dt><dd>${t('pr' + i + 'p')}</dd></div>`).join('')}</dl><p class="aide">${t('prG')}</p></section>`;
const pied = () => `<p class="pied">${t('editePar')} <b>${esc(EDITEUR.nom)}</b><br><button type="button" class="lien" id="b-ml">${t('mlT')}</button></p>`;
const confidentialite = () => dialogue(t('confidT'), t('confidP'), [[t('compris')]]);
/** Nouveau compte : 7 jours gratuits, une fois par téléphone. Ancien compte : 7 jours offerts une fois, à l'ouverture. Sans réseau, l'application redemande à l'ouverture suivante. */
async function essaiCompte() {
  if (!session || (!lire('essaiCompte') && lire('essaiDemande'))) return '';
  try { const { data, error } = await sb.rpc('essai_compte', { p_appareil: APPAREIL }); if (error || data === 'PLUS_TARD') return ''; garder('essaiCompte', null); garder('essaiDemande', 1); if (data === 'NON') return ''; garder('essai', null); garder('essaiFini', 1); return data; } catch { return ''; }
}
async function connexion(e) {
  e.preventDefault();
  const err = k => { $('err').textContent = t(k); }, brut = $('tel').value.trim(), mdp = $('mdp').value, admin = brut.includes('@');
  err(''); $('err').textContent = '';
  const tel = admin ? null : normaliser(brut);
  if (!admin && !tel) return err('TELEPHONE_INVALIDE');
  if (mode === 'creer') { if (admin || !mobileMoney(tel)) return err('NUMERO_MOBILE_MONEY'); if (mdp.length < 8) return err('MOT_DE_PASSE_COURT'); if (!$('accord').checked) return err('ACCORD_REQUIS'); }
  if (!sb) return err('RESEAU');
  const b = $('b-cnx'); b.disabled = true; b.textContent = t('chargement');
  try {
    if (mode === 'creer') {
      const r = await fetch(URL_SB + '/functions/v1/inscription', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CLE_SB }, body: JSON.stringify({ telephone: tel, mot_de_passe: mdp, accord: true }) });
      const j = await r.json(); if (j.code !== 'OK') throw new Error(j.code); garder('essaiCompte', 1);
    }
    const { data, error } = await sb.auth.signInWithPassword({ email: admin ? brut : `tel${tel}@invest-gabon.invalid`, password: mdp });
    if (error) throw new Error(error.code === 'invalid_credentials' ? 'IDENTIFIANTS' : error.message);
    session = data.session; garder('essaiDemande', null); const essai = await essaiCompte(); scrollTo(0, 0); await demarrer(); if (!session) return; if (essai === 'DEJA') toast(t('esDeja'), 8000); else if (essai && forfaitIci()) toast(t(essai === 'REPRIS' ? 'esRep' : 'esBienv', { m: t('esDur') }), 7000);
  } catch (x) { if ($('err')) { err(code(x)); b.disabled = false; b.textContent = t(mode); } }
}

/* ---- Localisation ---- */
function vueGps(entre) {
  poser(`<div class="carte form"><h2 class="titre">${t('gpsT')}</h2><p class="sous">${t('gpsP')}</p><button class="btn btn-primary" id="b-gps">${t('gpsB')}</button><p class="erreur" id="err" role="alert"></p></div>`, entre);
  $('b-gps').onclick = async () => {
    const b = $('b-gps'); b.disabled = true; b.textContent = t('gpsC'); $('err').textContent = '';
    const r = await localiser();
    if (position) return afficher();
    b.disabled = false; b.textContent = t('gpsB'); $('err').textContent = t(r === 1 ? 'gpsRefus' : 'gpsEchec');
  };
}
function localiser() {
  const essai = o => new Promise(ok => navigator.geolocation.getCurrentPosition(p => { position = { lat: p.coords.latitude, lon: p.coords.longitude }; ok(0); }, e => ok(e.code), o));
  if (!navigator.geolocation) return Promise.resolve(2);
  return essai({ enableHighAccuracy: true, timeout: 15000, maximumAge: 300000 }).then(c => c > 1 ? essai({ enableHighAccuracy: false, timeout: 15000, maximumAge: 3600000 }) : c);
}

/* ---- Explorer ---- */
const etat = l => cat.ouverts.includes(l.id) || forfaitIci() ? t('ouvert') : cat.reglages.paiement_actif && l.id === cat.reglages.exemple && !cat.admin ? t('gratuit') : cat.attente.includes(l.id) ? t('enVerif') : '';
const boutonLieu = l => { const c = l.c && lieu(l.c); return `<button type="button" class="lieu" data-lieu="${esc(l.id)}"><span><b>${esc(l.n)}</b><small>${l.k ? t('chefLieu') : t(l.t)}${c ? ' · ' + esc(c.n) : ''}</small></span><span class="etat">${etat(l)}</span>${ic('droite')}</button>`; };
const fourchette = x => x.a === x.b ? nb(x.a) : nb(x.a) + ' – ' + nb(x.b);
const srcPrix = x => x.t === 'regularisation' ? t(x.z === 'Libreville' ? 'srcEtatL' : 'srcEtat') : x.s;
const nomType = x => t(x.t, { n: x.n });
const lignePrix = x => `<div class="prix"><b>${esc(x.z === 'Toute la province' ? t('toutProv') : x.z)}</b><strong>${fourchette(x)} FCFA</strong><small>${nomType(x)}${x.d ? '. ' + esc(x.d) : ''}<br>${t('source')} : ${esc(srcPrix(x))}, ${esc(x.q)}</small></div>`;
/* Niveaux : 3 bon endroit, 2 à étudier, 1 risqué. Un lieu a le même niveau dans la recherche, sur la carte et dans son verdict (calculé par la base). */
const niveauNote = i => i >= 65 ? 3 : i >= 45 ? 2 : 1;
/* Sans note propre au lieu, celle de la province ne suffit pas pour dire « Bon endroit ». */
const niveauVerdict = x => x.loc ? niveauNote(x.i) : Math.min(2, niveauNote(x.i));
const legende = (k = 'nivP') => `<p class="legende">${[3, 2, 1].map(n => `<span class="n${n}"><i></i>${t(k + n)}</span>`).join('')}</p>`;
const pc = n => n + (langue ? '%' : '\u00a0%');
const barre = (x, i) => { const n = niveauNote(x.i); return `<li class="n${n}" style="--w:${x.i}%;--i:${i}"><span>${esc(nomSecteur(x.s))}</span><em>${pc(x.i)}</em><i></i><small>${t('nivP' + n)} · ${x.n == null ? t('potE') : t('potN', { n: nb(x.n) })}</small></li>`; };
const blocProvince = p => `${p.prix ? `<h3 class="sec">${t('prixT')}</h3>${p.prix.map(lignePrix).join('')}<p class="aide">${p.marche ? t('marche', { a: nb(p.marche.a), b: nb(p.marche.b), n: p.marche.n }) : t('marcheNon')}</p>` : ''}
  ${p.pot ? `<figure class="graphe"><figcaption><h3 class="sec">${t('potT')}</h3><p class="aide">${t('potP')}</p></figcaption>${legende()}<ol>${p.pot.slice(0, 6).map(barre).join('')}</ol>${p.pot.length > 6 ? `<details class="suite"><summary class="lien">${t('potPlus')}</summary><ol>${p.pot.slice(6).map(barre).join('')}</ol></details>` : ''}<p class="aide">${p.nb < 60 ? `<b>${t('potFaible', { n: nb(p.nb) })}</b> ` : ''}${t('potSrc', { n: nb(p.nb) })}</p></figure>` : ''}`;
const compte = (n, k) => n + ' ' + (n > 1 ? t(k) : t(k).replace(/s$/, ''));
const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const attrayantes = l => l.v ? l.v.split('3').length - 1 : 0;
const aEtudier = l => l.v ? l.v.split('2').length - 1 : 0;
const texteAttr = l => { const n = attrayantes(l), m = aEtudier(l); return t(n > 1 ? 'reAttr' : n ? 'reAttr1' : m ? 'reAttr0' : 'reAttrX', { n, m }); };
/** Province où se trouve la personne, si elle est au Gabon. */
function maProvince() { if (!position) return ''; let m = null, d = 60; for (const l of cat.lieux) if (l.lo != null) { const k = distance(position, { lat: +l.la, lon: +l.lo }); if (k < d) { d = k; m = l; } } return m ? m.p : ''; }
function lancerProvinces() {
  const z = $('provs'), l = [...cat.provinces].sort((a, b) => b.population - a.population), ici = maProvince(); if (!z) return; let c = -1, image = 0;
  z.innerHTML = l.map((p, i) => `<article class="pv${i % 3}"><b>${esc(p.nom)}</b><span>${esc(p.chef_lieu)}<br>${nb(p.population)} ${t('hab')}</span></article>`).join(''); $('pv-pts').innerHTML = l.map(() => '<i></i>').join(''); $('pv-top').innerHTML = '<li><span></span><b></b><u><i></i></u></li>'.repeat(3);
  const suivre = () => {
    image = 0; if (!z.isConnected) return; const m = z.scrollLeft + z.clientWidth / 2; let q = 0, plus = 1e9;
    [...z.children].forEach((a, i) => { const d = (a.offsetLeft + a.offsetWidth / 2 - m) / a.offsetWidth; if (Math.abs(d) < plus) { plus = Math.abs(d); q = i; } if (ANIME) a.style.transform = `scale(${1 - .1 * Math.min(1, Math.abs(d))}) rotate(${Math.max(-1, Math.min(1, d)) * 2.5}deg)`; });
    if (q === c) return; c = q; const p = l[q]; [...$('pv-pts').children].forEach((x, i) => x.classList.toggle('on', i === q));
    [...(p.pot || [])].sort((a, b) => b.i - a.i).slice(0, 3).forEach((x, i) => { const [n, v, u] = $('pv-top').children[i].children, nom = nomSecteur(x.s); if (n.textContent !== nom) { n.textContent = nom; animer(n, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 280, i * 40); } compter(v, x.i); u.firstChild.style.transform = `scaleX(${x.i / 100})`; });
    document.querySelectorAll('#liste details.province').forEach(d => { d.hidden = d.dataset.p !== p.nom; });
  };
  const aller = (i, doux) => { const a = z.children[i]; if (a) z.scrollTo({ left: a.offsetLeft - (z.clientWidth - a.offsetWidth) / 2, behavior: doux && ANIME ? 'smooth' : 'auto' }); };
  z.addEventListener('scroll', () => { if (!image) image = requestAnimationFrame(suivre); }, { passive: true });
  z.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); aller(c + s, true); } };
  z.onclick = e => { const a = e.target.closest('article'); if (a) aller([...z.children].indexOf(a), true); };
  montrerProvince = n => { const i = l.findIndex(p => p.nom === n); if (i < 0) return; aller(i); suivre(); };
  aller(Math.max(0, l.findIndex(p => p.nom === ici))); suivre();
}
/* ---- Accueil : une seule question. Le reste est rangé dans des pages courtes. ---- */
/* ---- La pile : trois photos du Gabon au départ, puis chaque réponse se pose par-dessus la précédente ---- */
const PHOTOS = { m: 'baie-des-rois', f: 'lope', v: 'libreville', a: 'marche', r: 'voie-express', c: 'cap-esterias', n: 'baie-nuit', k: 'kongou', d: 'front-de-mer', l: 'loango' };
const paysage = s => `<span class="dec" aria-hidden="true"><img src="paysages/${PHOTOS[s]}.webp" alt="" width="1000" height="710" decoding="async" draggable="false"></span>`;
const carteP = (s, h, a, b, id = '') => `<a class="carte-p p-${s}" data-s="${s}" href="${h}"${id && ` id="${id}"`}>${paysage(s)}<span class="txt"><b>${a}</b><span>${b}</span></span></a>`;
const LENT = 'cubic-bezier(.62,0,.16,1)', POSE = 'cubic-bezier(.16,.75,.24,1)';
/** Ce qui est à l'écran juste avant de changer de page : sert à enchaîner le mouvement. */
function photoPile() {
  if (!ANIME) return null; const v = $('vue'), prend = l => [...l].map(e => ({ e, s: e.dataset.s, n: +e.dataset.n, r: e.getBoundingClientRect() }));
  if (v.querySelector('.piles')) return { accueil: true, l: prend(v.querySelectorAll('.carte-p')) };
  return v.querySelector('.pile-v') ? { sens: location.hash, tete: prend(v.querySelectorAll('.tete-p'))[0], l: prend(v.querySelectorAll('.feuille')) } : null;
}
/** Laisse partir doucement les éléments de l'ancienne page, par-dessus la nouvelle. */
function fantomes(l, images, duree, retard = () => 0) {
  if (!l.length) return; const haut = Math.max(0, $('vue').getBoundingClientRect().top - 16), z = document.createElement('div'); z.className = 'fantomes'; z.inert = true; z.setAttribute('aria-hidden', 'true'); z.style.top = haut + 'px';
  l.forEach((x, k) => { x.e.removeAttribute('id'); x.e.querySelectorAll('[id]').forEach(i => i.removeAttribute('id')); x.e.style.cssText += `;position:absolute;margin:0;top:${x.r.top - haut}px;left:${x.r.left}px;width:${x.r.width}px;height:${x.r.height}px`; z.append(x.e); x.e.animate(images(x), { duration: duree, delay: retard(k), easing: LENT, fill: 'both' }); });
  document.body.append(z); setTimeout(() => z.remove(), duree + retard(l.length) + 60);
}
const lointain = (e, de, a) => animer(e.querySelector('.dec img'), [{ transform: `scale(${1.06 - de * .05})` }, { transform: `scale(${1.06 - a * .05})` }], 2400, 0, POSE);
const poserLignes = (z, d) => [...z.querySelectorAll('h2,.option,.res,.guide-t,.sous,.avis,summary,.aide')].filter(e => e.getClientRects().length).slice(0, 9).forEach((e, k) => animer(e, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], 1100, d + k * 90, POSE));
/** Enchaîne l'ancienne page (avant) et la nouvelle, déjà en place. */
function jouerPile(avant) {
  if (!avant || document.querySelector('#vue .page-v')) return; document.querySelectorAll('.fantomes').forEach(e => e.remove()); const v = $('vue'), H = innerHeight, cours = v.querySelector('.feuille.cours'), tete = v.querySelector('.tete-p'), cartes = [...v.querySelectorAll('.carte-p')];
  const monter = d => { animer(cours, [{ transform: `translateY(${Math.max(120, H - cours.getBoundingClientRect().top)}px)` }, { transform: 'none' }], 1450, d, POSE); poserLignes(cours, d + 380); };
  const partir = l => fantomes(l.slice().reverse(), x => [{ transform: 'none' }, { transform: `translateY(${H - x.r.top + 40}px)` }], 1150, k => k * 110);
  if (avant.accueil && tete) {
    const i = avant.l.findIndex(x => x.s === tete.dataset.s); if (i < 0) return;
    fantomes(avant.l.filter((x, k) => k !== i), x => [{ transform: 'none' }, { transform: `translateY(${x.r.top < avant.l[i].r.top ? -H : H}px)` }], 1600);
    animer(tete, [{ transform: `translateY(${avant.l[i].r.top - tete.getBoundingClientRect().top}px)` }, { transform: 'none' }], 1500, 0, LENT); lointain(tete, 0, -1); animer($('b-retour'), [{ opacity: 0 }, { opacity: 1 }], 800, 1200); monter(800);
  } else if (avant.tete && cartes.length) {
    const i = cartes.findIndex(c => c.dataset.s === avant.tete.s); partir(avant.l);
    cartes.forEach((c, k) => animer(c, [{ transform: `translateY(${k === i ? avant.tete.r.top - c.getBoundingClientRect().top : k < i ? -H : H}px)` }, { transform: 'none' }], 1600, 300, LENT)); if (cartes[i]) lointain(cartes[i], -1, 0); animer(v.querySelector('.titre'), [{ opacity: 0, transform: 'translateY(-40px)' }, { opacity: 1, transform: 'none' }], 1100, 900, POSE);
  } else if (avant.tete && tete && avant.tete.s === tete.dataset.s) {
    const de = Math.max(...avant.l.map(x => x.n)), a = +cours.dataset.n;
    if (a > de) { monter(80); v.querySelectorAll(`.feuille.fait[data-n="${a - 1}"] span,.feuille.fait[data-n="${a - 1}"] em`).forEach(e => animer(e, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 700, 120)); }
    else if (a < de) partir(avant.l.filter(x => x.n > a));
  }
}
/* La réponse touchée reste allumée un instant, puis la feuille suivante monte. */
document.addEventListener('click', e => {
  const o = e.target.closest('.feuille.cours .option'); if (!o || !ANIME || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const f = o.closest('.feuille'); if (f.dataset.pris) return; f.dataset.pris = '1'; o.classList.add('prise');
  setTimeout(() => { if (o.isConnected) location.hash = o.getAttribute('href'); }, 380);
});
function vueExplorer(entre) {
  if (monIdee.retour) { monIdee.retour = false; garderIdee(); }
  poser(`${note()}<h2 class="titre grand">${t('acQ')}</h2><div class="piles">${cat.cles ? carteP('m', '#choix/act', t('ac1'), t('ac1p')) : ''}${carteP('f', '#choix/ville', t('ac2'), t('ac2p'))}${carteP('d', '#tout/carte', t('ac3'), t('ac3p'))}</div>`, entre);
  if (entre || venu && venu.page) { document.querySelectorAll('.carte-p').forEach((c, i) => { animer(c, [{ transform: `translateY(${innerHeight}px)` }, { transform: 'none' }], 1700, (venu ? 350 : 150) + i * 220, POSE); lointain(c, 3, 0); }); if (venu) animer($('vue').querySelector('.titre'), [{ opacity: 0, transform: 'translateY(-30px)' }, { opacity: 1, transform: 'none' }], 1100, 800, POSE); }
}
let venuInfos = '';
const retourEn = (h = '') => { $('b-retour').onclick = () => { onglet = venuInfos ? 'infos' : 'explorer'; history.length > 1 ? history.back() : location.hash = h; }; };
const boutonRetour = () => `<button type="button" class="retour" id="b-retour">${ic('gauche')}${t('retour')}</button>`;
/* ===================== UN SEUL CHEMIN ===================== */
/* #choix/act → #choix/act/<activité> : les lieux rangés par couleur. #choix/ville → #choix/ville/<lieu> : les activités rangées par couleur. */
Object.assign(T, {
  chaA: ['Quelle activité ?', 'Which business?'], chaV: ['Quelle ville ?', 'Which town?'], chaE: ['Étape 1 sur 2', 'Step 1 of 2'], chaOu: ['Où l\'installer ?', 'Where to set it up?'], chaQuoi: ['Quoi lancer ici ?', 'What to launch here?'],
  chaAut: ['Mon activité n\'est pas dans la liste', 'My business is not on the list'], chaQ: ['Écrire une ville ou un quartier', 'Type a town or neighbourhood'], chaR: ['Aucun lieu ne porte ce nom.', 'No place has this name.'], chaF: ['Chercher avec tous les filtres', 'Search with all filters'], chaIci: ['Près de vous', 'Near you'],
  chaTV: ['Toutes les villes', 'All towns'], chaPlus: ['Voir les {n} autres', 'Show the other {n}'], chaLieux: ['{n} lieux', '{n} places'], chaLieu: ['1 lieu', '1 place'], chaActs: ['{n} activités', '{n} businesses'], chaAct: ['1 activité', '1 business'],
  chaC: ['{n} concurrents relevés', '{n} competitors listed'], chaC1: ['1 concurrent relevé', '1 competitor listed'], chaP: ['Note de la province, à vérifier', 'Province score, to be checked'], chaRien: ['Cette activité n\'est pas encore notée ici.', 'This business is not scored here yet.'],
  chaGo: ['Trouver selon mes goûts', 'Find one that suits me'], chaIdee: ['Faire analyser mon idée', 'Have my idea analysed'], chaAide: ['La couleur vient de la note du lieu. Ce n\'est pas une garantie de réussite.', 'The colour comes from the place\'s score. It is not a guarantee of success.'],
  pjT: ['Mes projets', 'My projects'], pjP: ['Vos étapes et votre dossier, au même endroit.', 'Your steps and your file, in one place.'], pjV: ['Aucun projet pour l\'instant', 'No project yet'], pjVp: ['Ouvrez un verdict, puis touchez « Combien je peux gagner ? » : le projet se range ici.', 'Open a verdict, then tap “How much can I earn?”: the project is saved here.'], pjE: ['Étape {n} sur 5 : {e}', 'Step {n} of 5: {e}'], pjFin: ['Toutes les étapes sont faites', 'All steps are done'], pjD: ['Mon dossier', 'My file'], pjDp: ['Budget, gain et PDF', 'Budget, earnings and PDF'], pjR: ['Revoir le verdict', 'See the verdict again'], pjX: ['Retirer ce projet', 'Remove this project'], pjXq: ['Vos étapes et vos chiffres pour ce projet seront effacés de ce téléphone. Un PDF déjà payé reste débloqué.', 'Your steps and figures for this project will be erased from this phone. A PDF you have paid for stays unlocked.'],
  infN: ['Nouveautés', 'News'], infS: ['Réalisations', 'Projects'],
  praT: ['Pratique', 'Practical'], pra1: ['Carte et itinéraire', 'Map and route'], pra1p: ['Vue du ciel, route et adresses', 'Satellite view, route and addresses'], pra2: ['Choisir selon mes goûts', 'Choose what suits me'], pra2p: ['Trois questions, puis trois activités', 'Three questions, then three businesses'], pra3: ['Prix des terrains', 'Land prices'], pra3n: ['Aucun prix relevé dans ce lieu', 'No price found in this place'], pra3e: ['Tarif de l\'État seulement', 'State rate only'], pra4: ['Contacts officiels', 'Official contacts'], pra4p: ['ANUTTC, ministère, mairie', 'ANUTTC, ministry, town hall'], pra5: ['Toutes les activités notées ici', 'All businesses scored here'],
  tvB: ['Tout voir, {p} FCFA pour {m}', 'See everything, {p} FCFA for {m}'], tvP: ['La note, les raisons, la comparaison, les prix des terrains et les contacts.', 'The score, the reasons, the comparison, land prices and contacts.'], cpF: ['Mon forfait', 'My pass']
});
const toutesAct = () => cat.cles.filter((c, i) => cat.lieux.some(l => +(l.v || '')[i])).sort((a, b) => nomSecteur(a).localeCompare(nomSecteur(b), langue ? 'en' : 'fr'));
const ligneN = (h, nom, sous = '', plus = '') => `<a class="option" href="${h}"${plus}><span><b>${esc(nom)}</b>${sous ? `<small>${sous}</small>` : ''}</span>${ic('droite')}</a>`;
let classements = {}, ouVoir = {};
async function classer(p) {
  const k = JSON.stringify(p); if (classements[k] && Date.now() - classements[k].le < 6e5) return classements[k].d; if (!cat.admin && cat.reglages.paiement_actif && !forfaitIci() && !(p.p_lieu && (cat.ouverts.includes(p.p_lieu) || p.p_lieu === cat.reglages.exemple))) return null;
  const { data, error } = await sb.rpc('classement', { ...p, p_appareil: APPAREIL }); if (error) throw error; if (data) classements[k] = { d: data, le: Date.now() }; return data;
}
/** Trois feuilles : bon endroit, à étudier, risqué. Une feuille vide ne s'affiche pas. */
function poserCouleurs(liste, n1, nn) {
  const page = document.querySelector('#vue .page-v'); if (!page) return; let z = page.querySelector('.cou'); const neuf = !z; if (neuf) { z = document.createElement('div'); z.className = 'vd cou'; page.querySelector('.f-page').before(z); }
  z.innerHTML = [3, 2, 1].map(k => {
    const l = liste.filter(x => x.v === k); l.sort((a, b) => (b.q ? b.q[1] : 0) - (a.q ? a.q[1] : 0) || (b.q ? b.q[0] : 0) - (a.q ? a.q[0] : 0) || (b.r || 0) - (a.r || 0) || a.n.localeCompare(b.n, 'fr')); if (!l.length) return '';
    const max = ouVoir[k] ? 999 : 6, reste = l.length - max;
    return `<section class="vd-f cou-${k}"><div class="cou-t"><h3>${t('vd' + k)}</h3><span>${l.length > 1 ? t(nn, { n: l.length }) : t(n1)}</span></div>${l.slice(0, reste === 1 ? max + 1 : max).map(x => `<a class="cou-l" href="#lieu=${encodeURIComponent(x.id)}" data-act="${esc(x.s)}"><span><b>${esc(x.n)}</b><small>${x.p ? esc(x.p) + (x.q ? '. ' : '') : ''}${x.q ? !x.q[1] ? t('chaP') : x.q[2] ? x.q[2] === 1 ? t('chaC1') : t('chaC', { n: nb(x.q[2]) }) : t('vdC0') : ''}</small></span>${x.q ? `<strong>${pc(x.q[0])}</strong>` : LOQUET}${ic('droite')}</a>`).join('')}${reste > 1 ? `<button type="button" class="cou-p" data-plus="${k}">${t('chaPlus', { n: reste })}</button>` : ''}</section>`;
  }).join('') || `<section class="vd-f cou-0"><p>${t('chaRien')}</p></section>`;
  z.onclick = e => { const a = e.target.closest('[data-act]'), b = e.target.closest('[data-plus]'); if (a) { hauteurs[location.hash] = scrollY; rech = { ...rechVide(), act: a.dataset.act }; vdChoix = { s: a.dataset.act, de: a.dataset.act }; } if (b) { ouVoir[b.dataset.plus] = 1; const y = scrollY; poserCouleurs(liste, n1, nn); scrollTo(0, y); const c = document.querySelectorAll(`.cou-${b.dataset.plus} .cou-l`)[6]; if (c) c.focus({ preventScroll: true }); } };
  if (neuf && performance.now() - pageLe < 2600) [...z.children].forEach((x, i) => animer(x, [{ transform: `translateY(${innerHeight}px)` }, { transform: 'none' }], 1450, 100 + i * 160, POSE));
}
let ouProv = '', ouPage = '';
function vueChoix(entre) {
  const [sens, a] = location.hash.slice(7).split('/').map(decodeURIComponent), acts = toutesAct(), moi = ++jeton; if (location.hash !== ouPage) { ouPage = location.hash; ouVoir = {}; }
  if (sens === 'faits') { onglet = 'infos'; infoVolet = 1; history.replaceState(null, '', location.pathname + location.search); return afficher(true); }
  if (sens === 'fait' && a) return vueFait(a, entre);
  if (sens === 'gabon') return vueGabon(a, entre);
  if (sens === 'act' && !a) {
    poser(`${boutonRetour()}<h2 class="titre">${t('chaA')}</h2><p class="sous">${t('chaE')}</p><div class="options lignes">${acts.map(x => ligneN('#choix/act/' + encodeURIComponent(x), nomSecteur(x))).join('')}${ligneN('#idee', t('chaAut'), t('chaIdee'))}</div>`, entre); return retourEn();
  }
  if (sens === 'act' && acts.includes(a)) {
    const i = cat.cles.indexOf(a), pop = Object.fromEntries(cat.provinces.map(p => [p.nom, +p.population])), notes = classements[JSON.stringify({ p_secteur: a })];
    poser(`${note()}${boutonRetour()}<h2 class="titre">${esc(nomSecteur(a))}</h2><p class="sous">${t('chaOu')}</p><p class="aide">${t('chaAide')}</p>`, entre); retourEn();
    const page = document.querySelector('#vue .page-v'), c = document.createElement('select'); c.className = 'vd-act'; c.setAttribute('aria-label', t('provL')); c.innerHTML = `<option value="">${t('chaTV')}</option>${cat.provinces.map(p => `<option ${p.nom === ouProv ? 'selected' : ''}>${esc(p.nom)}</option>`).join('')}`; page.querySelector('.f-tete:not(.f-avant)').append(c);
    let q = notes && notes.d; const dessiner = () => poserCouleurs(cat.lieux.filter(l => +(l.v || '')[i] && (ouProv ? l.p === ouProv : l.t === 'ville')).map(l => ({ id: l.id, s: a, n: l.n, v: +l.v[i], p: l.c && lieu(l.c) ? lieu(l.c).n : ouProv ? '' : l.p, q: q && q[l.id], r: (l.k ? 1e8 : 0) + pop[l.p] })), 'chaLieu', 'chaLieux');
    dessiner(); c.onchange = () => { ouProv = c.value; ouVoir = {}; dessiner(); };
    classer({ p_secteur: a }).then(d => { if (d && moi === jeton && page.isConnected && !q) { q = d; dessiner(); } }).catch(() => {}); return;
  }
  const l = sens === 'ville' && a && lieu(a);
  if (l) {
    const notes = classements[JSON.stringify({ p_lieu: a })]; rech = rechVide();
    poser(`${note()}${boutonRetour()}<h2 class="titre">${esc(l.n)}</h2><p class="sous">${t('chaQuoi')}</p><p class="aide">${t('chaAide')}</p><div class="options lignes">${ligneN('#lieu=' + encodeURIComponent(a), t('chaGo'), t('pra2p'), ' id="cha-go"')}${ligneN('#idee', t('chaIdee'))}</div>`, entre); retourEn(); $('cha-go').onclick = () => { praVoulu = 2; };
    const page = document.querySelector('#vue .page-v'); let q = notes && notes.d; const dessiner = () => poserCouleurs(cat.cles.map((s, i) => ({ id: a, s, n: nomSecteur(s), v: +(l.v || '')[i] || 0, q: q && q[s] })), 'chaAct', 'chaActs');
    dessiner(); classer({ p_lieu: a }).then(d => { if (d && moi === jeton && page.isConnected && !q) { q = d; dessiner(); } }).catch(() => {}); return;
  }
  if (sens !== 'ville' || a) { location.replace('#choix/ville'); return; }
  let pres = null; if (position) { let d = 60; cat.lieux.forEach(x => { if (x.t === 'ville' && x.lo != null) { const k = distance(position, { lat: +x.la, lon: +x.lo }); if (k < d) { d = k; pres = x; } } }); }
  poser(`${boutonRetour()}<h2 class="titre">${t('gaO')}</h2><input class="recherche" id="cv-q" type="search" enterkeyhint="search" autocomplete="off" placeholder="${t('chaQ')}" aria-label="${t('chaQ')}"><div class="options lignes" id="cv-l"></div><a class="btn btn-secondary large bouton-lien" href="#recherche" style="margin-top:18px">${t('chaF')}</a>`, entre); retourEn();
  document.querySelector('#vue .f-page').insertAdjacentHTML('beforebegin', `<div class="vd cou"><section class="vd-f cou-0 ga-t"><a class="cou-l" href="#choix/gabon"><span><b>${t('gaT')}</b><small>${t('gaTp', { n: secteurs.length })}</small></span>${ic('droite')}</a></section></div>`);
  const lister = () => { const s = sansAccent($('cv-q').value.trim()), v = cat.lieux.filter(x => s ? sansAccent(x.n).includes(s) : x.t === 'ville'); v.sort((x, y) => s ? (sansAccent(y.n).startsWith(s) ? 1 : 0) - (sansAccent(x.n).startsWith(s) ? 1 : 0) || (x.t === 'ville' ? 0 : 1) - (y.t === 'ville' ? 0 : 1) || x.n.localeCompare(y.n, 'fr') : (y === pres) - (x === pres) || (y.k ? 1 : 0) - (x.k ? 1 : 0) || x.n.localeCompare(y.n, 'fr')); $('cv-l').innerHTML = v.length ? v.slice(0, 60).map(x => ligneN('#choix/ville/' + encodeURIComponent(x.id), x.n, x === pres && !s ? t('chaIci') : `${x.c && lieu(x.c) ? esc(lieu(x.c).n) + ', ' : ''}${esc(x.p)}`)).join('') : `<p class="vide">${t('chaR')}</p>`; };
  lister(); $('cv-q').oninput = lister;
}
/* ---- Mes projets : les étapes et le dossier de chaque projet, sur ce téléphone ---- */
const cleP = k => { const i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
let payesP = [];
function garderProjet(k) { const g = lire('projet') || {}; if (!g[k]) { g[k] = 2; garder('projet', g); } }
function vueMesLieux(entre) {
  const vus = [...cat.attente, ...cat.ouverts].map(lieu).filter(Boolean);
  poser(`${note()}<h2 class="titre">${t('pjT')}</h2><p class="sous">${t('pjP')}</p><div id="l-projets"></div>${vus.length ? `<details class="suite"><summary class="lien">${t('dsLieux')} (${vus.length})</summary><div class="mes">${vus.map((x, i) => `<div style="--i:${Math.min(i, 8)}">${boutonLieu(x)}</div>`).join('')}</div></details>` : ''}`, entre);
  const z = $('l-projets'), dessiner = () => {
    if (!z.isConnected) return; const p = lire('projet') || {}, d = lire('dossiers') || {}, cles = [...new Set([...Object.keys(d).sort((a, b) => (d[b].le || 0) - (d[a].le || 0)), ...payesP, ...Object.keys(p).reverse()])].filter(k => lieu(cleP(k)[0]) && secteurs.some(x => x.code === cleP(k)[1]));
    z.innerHTML = cles.length ? cles.map(k => {
      const [i, s] = cleP(k), l = lieu(i), n = Math.min(5, Math.max(2, p[k] || 2)), v = +(l.v || '')[(cat.cles || []).indexOf(s)] || 0, e = n < 5 ? t('vdE' + (n + 1)) : '', lien = n === 2 ? [recherche(`${nomSecteur(s)} ${l.n} ${l.c && lieu(l.c) ? lieu(l.c).n + ' ' : ''}Gabon`), 'vdE3l'] : n === 3 ? ['https://investingabon.ga', 'vdE4l'] : null;
      return `<article class="carte pj" data-k="${esc(k)}"><h3>${esc(nomSecteur(s))}</h3><p class="pj-l">${esc(l.n)}${v ? `<span class="pj-v v${v}">${t('vd' + v)}</span>` : ''}</p><div class="pj-b" role="img" aria-label="${n < 5 ? t('vdEt', { n: n + 1 }) : t('vdFin')}">${[1, 2, 3, 4, 5].map(q => `<i class="${q <= n ? 'o' : ''}"></i>`).join('')}</div>
      <p class="pj-e"><b>${n < 5 ? t('pjE', { n: n + 1, e: e.toLowerCase() }) : t('pjFin')}</b>${n < 5 ? `<span>${t(`vdE${n + 1}p`)}</span>` : ''}</p>${lien ? `<a class="lien pj-a" target="_blank" rel="noopener" href="${esc(lien[0])}">${t(lien[1])}</a>` : ''}${n < 5 ? `<button type="button" class="btn btn-primary large" data-pj="1">${t(`vdE${n + 1}b`)}</button>` : ''}
      <div class="options lignes">${ligneN(lienDossier(i, s), t('pjD'), payesP.includes(k) || d[k] && d[k].paye ? t('dsPaye') : t('pjDp'))}${ligneN('#lieu=' + encodeURIComponent(i), t('pjR'), '', ` data-act="${esc(s)}"`)}</div><p class="pj-x">${n > 2 ? `<button type="button" class="lien" data-pj="-1">${t('vdRec')}</button>` : ''}<button type="button" class="lien" data-pj="x">${t('pjX')}</button></p></article>`;
    }).join('') : etatVide('mesLieux', t('pjV'), t('pjVp'), `<a class="btn btn-primary" href="#choix/act">${t('ac1')}</a>`);
  };
  z.onclick = e => {
    const a = e.target.closest('[data-act]'); if (a) { rech = { ...rechVide(), act: a.dataset.act }; vdChoix = { s: a.dataset.act, de: a.dataset.act }; return; }
    const b = e.target.closest('[data-pj]'); if (!b) return; const k = b.closest('.pj').dataset.k, g = lire('projet') || {};
    if (b.dataset.pj === 'x') return dialogue(t('pjX'), `<p>${t('pjXq')}</p>`, [[t('pjX'), () => { const h = lire('projet') || {}, d = lire('dossiers') || {}; delete h[k]; delete d[k]; garder('projet', h); garder('dossiers', d); payesP = payesP.filter(x => x !== k); dessiner(); }], [t('annuler')]]);
    const n = Math.min(5, Math.max(2, (g[k] || 2) + +b.dataset.pj)); g[k] = n; garder('projet', g); dessiner(); const c = [...z.querySelectorAll('.pj')].find(x => x.dataset.k === k); if (c && b.dataset.pj === '1') animer(c.querySelectorAll('.pj-b i')[n - 1], [{ transform: 'scaleX(0)' }, { transform: 'none' }], 1200, 0, POSE); if (c) c.querySelector('button').focus({ preventScroll: true });
  };
  dessiner(); sb.rpc('mes_dossiers').then(({ data, error }) => { if (!error && data) { payesP = data.map(x => x.l + '|' + x.s); dessiner(); } }).catch(() => {});
}
function vueAide(entre) {
  poser(`${boutonRetour()}<h2 class="titre grand">${t('aiT')}</h2><ol class="aide-l">${[1, 2, 3, 4].map(k => `<li><b>${t('ai' + k)}</b><p>${t('ai' + k + 'p')}</p></li>`).join('')}</ol><h3 class="sec">${t('aiN')}</h3><p class="sous">${t('aiNp')}</p><a class="btn btn-primary large bouton-lien" href="#">${t('aiB')}</a>`, entre); retourEn();
}
/* ---- La carte et les provinces, sur une seule page ---- */
let provVoulue = '', montrerProvince = () => {};
function ouvrirProvince(n) { const d = [...document.querySelectorAll('details.province')].find(x => x.dataset.p === n); if (!d) { provVoulue = n; location.hash = 'tout/carte'; return; } montrerProvince(n); d.open = true; d.querySelector('.graphe').scrollIntoView({ block: 'start', behavior: ANIME ? 'smooth' : 'auto' }); }
function vueTout(entre) {
  poser(`${boutonRetour()}${cat.cles ? a3D() ? blocRelief() : blocCarte() : ''}<section class="bloc" id="b-prov"><h3 class="sec">${t('acProv')}</h3><div class="provs" id="provs" tabindex="0" aria-label="${t('acProv')}"></div><div class="pv-pts" id="pv-pts" aria-hidden="true"></div><ul class="tb-top" id="pv-top"></ul><div id="liste"></div></section>${cat.cles && a3D() ? blocProjets() : ''}${blocRecyclage(true)}`, entre); retourEn();
  if (cat.cles) { if ($('plan')) lancerCarte(); lancerRelief(); }
  if ($('b-recyc')) $('b-recyc').onclick = () => { const a = $('rel-act') || $('activite'); a.value = 'recyclage'; a.dispatchEvent(new Event('change')); a.scrollIntoView({ block: 'start', behavior: ANIME ? 'smooth' : 'auto' }); };
  const provinces = () => cat.provinces.map(p => {
    const v = cat.lieux.filter(l => l.p === p.nom && l.t === 'ville'), q = cat.lieux.filter(l => l.p === p.nom && l.t === 'quartier');
    return `<details class="province" data-p="${esc(p.nom)}"><summary><span><b>${t('prDet')}</b><small>${esc(p.nom)}, ${compte(v.length, 'nVilles')}${q.length ? ', ' + compte(q.length, 'nQuartiers') : ''}</small></span><span class="fl">${ic('droite')}</span></summary>
    <p class="filieres">${esc(p.filieres)}</p>${blocProvince(p)}<h3 class="sec">${langue ? 'Towns' : 'Villes'}</h3>${v.map(l => boutonLieu(l) + (q.some(x => x.c === l.id) ? `<div class="quartiers">${q.filter(x => x.c === l.id).map(x => `<button type="button" class="puce ${cat.ouverts.includes(x.id) ? 'ouvert' : ''}" data-lieu="${esc(x.id)}">${esc(x.n)}</button>`).join('')}</div>` : '')).join('')}</details>`;
  }).join('');
  if ($('liste')) { $('liste').innerHTML = provinces(); lancerProvinces(); } if (provVoulue && $('liste')) { const n = provVoulue; provVoulue = ''; setTimeout(() => ouvrirProvince(n), 350); }
}

/* ---- Résultats : recherche, filtres et tri sur le téléphone, donc instantanés et disponibles hors ligne ---- */
const rechVide = () => ({ q: '', act: '', prov: '', type: '', niv: '', tri: 'note', n: 20, focus: false });
let rech = rechVide();
function resultats() {
  const i = rech.act ? cat.cles.indexOf(rech.act) : -1, s = sansAccent(rech.q.trim()), note = {}; if (rech.act) cat.provinces.forEach(p => { note[p.nom] = ((p.pot || []).find(x => x.s === rech.act) || { i: 0 }).i; });
  const niv = l => i >= 0 ? +(l.v || '')[i] || 0 : niveauLieuTous(l);
  const l = cat.lieux.filter(x => (!s || sansAccent(x.n).includes(s) || sansAccent(x.p).includes(s) || (x.c && lieu(x.c) && sansAccent(lieu(x.c).n).includes(s))) && (!rech.prov || x.p === rech.prov) && (!rech.type || x.t === rech.type) && (!rech.niv || niv(x) === +rech.niv) && (i < 0 || niv(x)))
    .map(x => ({ x, v: niv(x), a: attrayantes(x), km: x.lo != null && position ? distance(position, { lat: +x.la, lon: +x.lo }) : null }));
  const loin = z => z.km == null ? 1e9 : z.km, nom = (a, b) => a.x.n.localeCompare(b.x.n, 'fr'), debut = z => s && sansAccent(z.x.n).startsWith(s) ? 1 : 0;
  const tri = { note: (a, b) => debut(b) - debut(a) || b.v - a.v || (rech.act ? note[b.x.p] - note[a.x.p] : 0) || b.a - a.a || aEtudier(b.x) - aEtudier(a.x) || nom(a, b), proche: (a, b) => loin(a) - loin(b) || nom(a, b), az: nom }[rech.tri];
  return l.sort(tri);
}
function acces(l) {
  const r = cat.reglages;
  if (cat.admin || !r.paiement_actif || forfaitIci() || cat.ouverts.includes(l.id)) return `<span class="acces oui">${t('reOuv')}</span>`;
  if (l.id === r.exemple) return `<span class="acces oui">${t('reGra')}</span>`;
  return `<span class="acces">${LOQUET}${cat.attente.includes(l.id) ? t('enVerif') : t('reFor')}</span>`;
}
const carteLieu = ({ x, v, a, km }) => { const c = x.c && lieu(x.c); return `<button type="button" class="res" data-lieu="${esc(x.id)}"><b>${esc(x.n)}</b><small>${x.k ? t('chefLieu') : t(x.t)}${c ? ', ' + esc(c.n) : ''}, ${esc(x.p)}</small>${niveauL(v, rech.act ? t('niv' + v) : texteAttr(x))}<span class="droite">${acces(x)}<span>${km == null ? '' : (z => z ? t('reKmR', { k: nb(z.km) }) : t('reKmV', { k: nb(km < 10 ? Math.round(km * 10) / 10 : Math.round(km)) }))(parRoute(x.id) || (x.c && parRoute(x.c)))}</span></span></button>`; };
function vueRecherche(entre) {
  const opt = (l, v) => l.map(([k, n]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(n)}</option>`).join('');
  const f = (k, nom, l) => `<label class="filtre"><span class="cache">${nom}</span><select data-r="${k}">${opt(l, rech[k])}</select></label>`;
  poser(`<div class="barre-r"><div class="ligne-r"><button type="button" class="retour" id="b-retour" aria-label="${t('retour')}">${ic('gauche')}</button><input class="recherche" id="r-q" type="search" enterkeyhint="search" autocomplete="off" placeholder="${t('reQ')}" aria-label="${t('reT')}" value="${esc(rech.q)}"></div>
  <div class="rail" role="group" aria-label="${t('reT')}">${f('act', t('reAct'), [['', t('reAct')], ...(cat.cles ? activites() : []).map(c => [c, nomSecteur(c)])])}${f('tri', t('reTri'), [['note', t('reTri1')], ...(position ? [['proche', t('reTri2')]] : []), ['az', t('reTri3')]])}${f('prov', t('reProv'), [['', t('reProv')], ...cat.provinces.map(p => [p.nom, p.nom])])}${f('niv', t('reNiv'), [['', t('reNiv')], ...[3, 2, 1].map(n => [String(n), t('niv' + n)])])}${f('type', t('reType'), [['', t('reType')], ['ville', t('reVille')], ['quartier', t('reQuart')]])}</div></div>
  ${note()}<p class="compte-r" id="r-n" role="status"></p><div id="r-l"></div>`, entre);
  const dessiner = () => ranger($('r-l'), 'data-lieu', tracerListe);
  const tracerListe = () => {
    const l = resultats();
    document.querySelectorAll('[data-r]').forEach(x => x.parentNode.classList.toggle('actif', x.dataset.r === 'tri' ? x.value !== 'note' : !!x.value));
    $('r-n').textContent = l.length ? t(l.length > 1 ? 'reN' : 'reN1', { n: nb(l.length) }) : '';
    $('r-l').innerHTML = l.length ? l.slice(0, rech.n).map(carteLieu).join('') + (l.length > rech.n ? `<button type="button" class="btn btn-secondary large" id="r-plus">${t('rePlus')}</button>` : '') : etatVide('loupe', t('reVide'), t('reVideP'), `<button type="button" class="btn btn-secondary" id="r-eff">${t('reEff')}</button>`);
    if ($('r-plus')) $('r-plus').onclick = () => { rech.n += 20; dessiner(); };
    if ($('r-eff')) $('r-eff').onclick = () => { rech = rechVide(); vueRecherche(false); };
  };
  /* Une activité tapée au clavier (« pêche ») devient un filtre quand aucun lieu ne porte ce nom */
  /* Une ville écrite au clavier passe avant les filtres restés actifs */
  const sansFiltre = () => {
    const q = rech.q.trim(); if ($('r-sans')) $('r-sans').remove(); if (q.length < 3 || resultats().length || !(rech.act || rech.prov || rech.niv || rech.type)) return; const avant = rech; rech = { ...rechVide(), q: rech.q, tri: rech.tri };
    if (!resultats().length) { rech = avant; return; } document.querySelectorAll('[data-r]').forEach(x => { x.value = rech[x.dataset.r]; }); $('r-n').insertAdjacentHTML('beforebegin', `<p class="aide" id="r-sans" role="status">${t('reSans', { q: esc(q) })}</p>`);
  };
  const parActivite = () => { const s = sansAccent(rech.q.trim()); if (s.length < 4 || rech.act || !cat.cles || resultats().length) return; const a = activites().find(c => sansAccent(nomSecteur(c)).includes(s)); if (a) { rech.act = a; rech.q = ''; document.querySelector('[data-r=act]').value = a; $('r-q').value = ''; } };
  $('b-retour').onclick = () => { history.length > 1 ? history.back() : location.hash = ''; };
  $('r-q').oninput = e => { rech.q = e.target.value; rech.n = 20; sansFiltre(); parActivite(); dessiner(); };
  $('r-q').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
  document.querySelectorAll('[data-r]').forEach(x => { x.onchange = () => { rech[x.dataset.r] = x.value; rech.n = 20; dessiner(); }; });
  tracerListe(); if (rech.focus) { rech.focus = false; $('r-q').focus(); }
}

/* ---- Recyclage : les provinces classées par quantité de déchets estimée, avec un fait vérifié pour chacune ---- */
const FAITS_DECHETS = {
  'Estuaire': [['Près de 1 000 tonnes par jour en décharge dans le Grand Libreville. NAMé Recycling, à Owendo, recycle le plastique.', 'Nearly 1,000 tonnes a day go to landfill in Greater Libreville. NAMé Recycling, in Owendo, recycles plastic.'], 'Gabonreview, 12/2026 ; Go Africa Online'],
  'Haut-Ogooué': [['Franceville a reçu 250 bacs à ordures en 2024 pour réduire les tas dans les quartiers.', 'Franceville received 250 bins in 2024 to reduce piles in its neighbourhoods.'], '7 Jours Info, 10/2024'],
  'Ogooué-Maritime': [['Port-Gentil nettoie la ville chaque trimestre. L\'aciérie ouverte en septembre 2026 y utilise la ferraille.', 'Port-Gentil runs a clean-up every quarter. The steelworks opened there in September 2026 uses scrap metal.'], 'Gabon Media Time, 01/2026 ; G9 Infos, 09/2026'],
  'Woleu-Ntem': [['Oyem est citée parmi les villes où les ordures débordent dans les rues.', 'Oyem is named among the towns where waste spills onto the streets.'], 'Gabon Media Time, 09/2026'],
  'Ngounié': [['Mouila est citée parmi les villes touchées par les dépôts d\'ordures.', 'Mouila is named among the towns affected by waste dumping.'], 'Gabonclic, 09/2026'],
  'Moyen-Ogooué': [['Lambaréné est citée parmi les villes touchées. Des bacs réservés aux bouteilles en plastique y ont été offerts à la mairie.', 'Lambaréné is named among the towns affected. Its town hall was given bins for plastic bottles only.'], 'Gabonclic, 09/2026 ; Gabonreview, 2025'],
  'Ogooué-Ivindo': [['Makokou a mis ses 32 quartiers en concours de propreté en août 2026.', 'Makokou ran a clean-neighbourhood contest across its 32 districts in August 2026.'], 'Gabonreview, 08/2026'],
  'Ogooué-Lolo': [['Koulamoutou est citée parmi les villes touchées par les dépôts d\'ordures.', 'Koulamoutou is named among the towns affected by waste dumping.'], 'Gabonclic, 09/2026'],
  'Nyanga': [['Tchibanga a retiré les bacs de la rue pour ramasser les ordures auprès des familles.', 'Tchibanga removed street bins to collect waste directly from households.'], 'Ogooué Info']
};
function blocRecyclage(surCarte) {
  if (!cat || !(cat.cles || []).includes('recyclage')) return '';
  const total = cat.provinces.reduce((a, p) => a + +p.population, 0), l = [...cat.provinces].sort((a, b) => b.population - a.population).map(p => ({ nom: p.nom, i: 100 * p.population / total, n: niveauNote(((p.pot || []).find(x => x.s === 'recyclage') || {}).i || 0) }));
  const part = x => (x.i < 10 ? x.i.toFixed(1) : String(Math.round(x.i))).replace('.', langue ? '.' : ',');
  return `<details class="province recyc"><summary><span><b>${t('recT')}</b><small>${t('recS', { p: esc(l[0].nom), q: esc(l[1].nom) })}</small></span><span class="fl">${ic('droite')}</span></summary>
  <figure class="graphe">${legende()}<ol>${l.map((x, k) => { const [d, s] = FAITS_DECHETS[x.nom] || [['', ''], '']; return `<li class="n${x.n}" style="--w:${Math.max(1, x.i).toFixed(1)}%;--i:${k}"><span>${k + 1}. ${esc(x.nom)}</span><em>${part(x)} %</em><i></i><small>${d[langue]}${s ? `<br>${t('source')} : ${s}` : ''}</small></li>`; }).join('')}</ol><p class="aide">${t('recA')}</p>${surCarte ? `<button type="button" class="btn btn-secondary" id="b-recyc">${t('recB')}</button>` : ''}</figure></details>`;
}

/* ---- Carte des opportunités ---- */
let filtre = '';
const textesCarte = () => ({ deuxDoigts: t('deuxDoigts'), ctrl: t('ctrl'), plein: t('plein'), quitter: t('quitter'), plus: t('plus'), moins: t('moins'), plan: t('plan'), sat: t('satellite'), vue3d: t('vue3d'), fermer: t('fermer'), moi: t('relMoi'), ouSuis: t('relOu'), toutPays: t('toutPays') });
const verts = p => (p.pot || []).filter(x => x.i >= 65).length;
function niveauProvince(p) {
  if (filtre) { const x = (p.pot || []).find(y => y.s === filtre); return x ? niveauNote(x.i) : 0; }
  const n = verts(p); return !p.pot ? 0 : n >= 10 ? 3 : n >= 6 ? 2 : 1;
}
const niveauLieuTous = l => { if (!l.v) return 0; return l.v.includes('3') ? 3 : l.v.includes('2') ? 2 : 1; };
function niveauLieu(l) {
  if (!l.v) return 0;
  if (filtre) return +l.v[cat.cles.indexOf(filtre)] || 0;
  return niveauLieuTous(l);
}
const activites = () => cat.cles.filter(c => cat.provinces.some(p => (p.pot || []).some(x => x.s === c))).sort((a, b) => nomSecteur(a).localeCompare(nomSecteur(b), langue ? 'en' : 'fr'));
const blocCarte = () => `<section class="opp"><h2 class="titre">${t('carteT')}</h2>
  <div class="field"><label for="activite">${t('activite')}</label><select id="activite"><option value="">${t('toutes')}</option>${activites().map(c => `<option value="${esc(c)}" ${c === filtre ? 'selected' : ''}>${esc(nomSecteur(c))}</option>`).join('')}</select></div>
  ${legende()}<div id="plan" class="nat"><p class="vide">${t('chargement')}</p></div><div id="choix" aria-live="polite"><p class="aide">${t('carteP')}</p></div>
  <h3 class="sec">${t('projT')}</h3><div class="quartiers">${(cat.projets || []).map((p, i) => `<button type="button" class="puce" data-projet="${i}">${esc(p.n)}</button>`).join('')}</div><p class="aide" style="margin-bottom:22px">${t('carteA')}</p></section>`;
const blocProjets = () => `<div class="options lignes" style="margin:8px 0 22px">${ligneN('#choix/faits', t('faTous'), t('faS'))}</div>`;
const blocProjet = p => `<b>${esc(p.n)}</b><span class="statut">${esc(p.e)} · ${esc(p.p)}</span><p>${esc(p.d)}${p.x ? ' ' + t('approx') : ''}</p><small>${t('source')} : ${esc(p.o)}, ${esc(p.q)}</small>`;
/* Hologramme : la province qui compte le plus de commerces et services répertoriés, et ses activités les mieux notées.
   Si une activité est choisie, la province où elle est la mieux notée. */
function enVogue() {
  const l = cat.provinces.filter(p => (p.pot || []).length), n = p => filtre ? (p.pot.find(x => x.s === filtre) || { i: -1 }).i : 0;
  const p = l.sort((a, b) => n(b) - n(a) || b.nb - a.nb)[0]; if (!p || (filtre && n(p) < 0)) return null;
  const m = Math.max(...p.pot.map(x => x.i)), noms = (filtre ? [filtre] : p.pot.filter(x => x.i === m).slice(0, 3).map(x => x.s)).map(nomSecteur);
  return { nom: p.nom, noms, dit: t('holoA', { p: p.nom, a: noms.join(', ') }) };
}
/* Le Gabon vu du ciel : photo satellite et colonnes de lumière à la hauteur des notes. Le moteur 3D n'est téléchargé
   que si la personne arrive jusqu'à elle ; sans 3D sur le téléphone, le bloc disparaît et la carte du dessous suffit. */
const SEUIL = 65; let relief3d = null, suivreRelief = () => {};
let troisD = null;
const a3D = () => { if (troisD === null) try { const g = document.createElement('canvas').getContext('webgl2'); troisD = !!g; if (g) g.getExtension('WEBGL_lose_context')?.loseContext(); } catch { troisD = false; } return troisD; };
const blocRelief = () => !a3D() ? '' : `<section class="rel" id="rel"><h2 class="titre">${t('relT')}</h2>
  <div class="field"><label for="rel-act">${t('relAct')}</label><select id="rel-act"><option value="" hidden>${t('relAct')}</option>${activites().map(c => `<option value="${esc(c)}">${esc(nomSecteur(c))}</option>`).join('')}</select></div>
  <div class="rel-cadre"><div class="rel-dit" aria-live="polite"><b id="rel-b">${t('relQ')}</b><span id="rel-s">${t('relQP')}</span></div><div class="rel-scene" id="rel-scene"></div>
  <p class="rel-leg"><span><i style="background:#2FB37C"></i>${t('relOk')}</span><span><i style="background:#F2B51D"></i>${t('relNon')}</span><span><i style="background:#4A7FE6"></i>${t('relNote')}</span></p></div>
  <div id="rel-choix" aria-live="polite"></div><p class="aide">${t('relAide')}</p><button type="button" class="btn btn-secondary" id="rel-re">${t('relRe')}</button></section>`;
function lancerRelief() {
  suivreRelief = () => {}; const bloc = $('rel'); if (!bloc) return; const scene = $('rel-scene'), choix = $('rel-act');
  const noteDe = (p, s) => ((p.pot || []).find(x => x.s === s) || { i: 0 }).i, notes = s => Object.fromEntries(cat.provinces.map(p => [p.nom, noteDe(p, s)]));
  let r = null, act = '', suite = [], change = false, touchee = '';
  const dire = (b, s) => { const x = $('rel-b'); if (!x) return; if (x.textContent !== b) { x.textContent = b; const d = x.parentNode; d.classList.remove('neuf'); void d.offsetWidth; d.classList.add('neuf'); } $('rel-s').textContent = s; };
  const fiche = () => {
    const z = $('rel-choix'); if (!z) return; const p = cat.provinces.find(x => x.nom === touchee); if (!p || !act) { z.innerHTML = ''; return; }
    const i = noteDe(p, act), m = SEUIL - i, n = niveauNote(i);
    z.innerHTML = `<div class="choix"><b>${esc(p.nom)}</b><span class="legende"><span class="n${n}"><i></i>${t('nivP' + n)}</span></span><p>${t('noteP', { s: esc(nomSecteur(act)), i })}. ${m > 1 ? t('relP', { n: m }) : m === 1 ? t('relP1') : t('relPOk')}</p><button type="button" class="btn btn-secondary" id="rel-graphe">${t('voirGraphe')}</button></div>`;
    $('rel-graphe').onclick = () => ouvrirProvince(p.nom);
  };
  const plusPres = () => { if (!position) return null; let m = null; for (const l of cat.lieux) if (l.lo != null) { const k = distance(position, { lat: +l.la, lon: +l.lo }); if (!m || k < m.k) m = { l, k }; } return m; };
  const carteInfo = (id, km) => { const l = lieu(id), c = l.c && lieu(l.c), n = act ? +(l.v || '')[cat.cles.indexOf(act)] || 0 : niveauLieuTous(l); return `${km == null ? '' : `<p class="ci-moi">${t('relMoi')}. ${t('relPres', { l: esc(l.n), k: nb(km < 10 ? Math.round(km * 10) / 10 : Math.round(km)) })}</p>`}<b>${esc(l.n)}</b><small>${c ? esc(c.n) + ', ' : ''}${esc(l.p)}</small>${niveauL(n, (act ? nomSecteur(act) + ' : ' : '') + t('niv' + n))}<button type="button" class="btn btn-primary" data-lieu="${esc(l.id)}">${t('ouvrirFiche')}</button>`; };
  const jouer = s => { act = s; choix.value = s; r.montrer(notes(s)); fiche(); };
  const etape = e => {
    if (e === 'debut') return dire(t('relQ'), t('relQP')); if (e === 'notes') return change ? dire(t('relC'), nomSecteur(act)) : dire(nomSecteur(act), t('relN')); if (e === 'seuil') return dire(t('relS', { s: SEUIL }), t('relSP'));
    const l = Object.values(notes(act)), n = l.filter(x => x >= SEUIL).length, m = l.length; dire(t(n === m ? 'relBT' : n > 1 ? 'relB' : n ? 'relB1' : 'relB0', { n, m }), n === m || !n ? nomSecteur(act) : t('relBP', { a: nomSecteur(act) }));
    if (e === 'fin' && suite.length) { change = true; const s = suite.shift(); setTimeout(() => { if (r && relief3d === r && act !== s) jouer(s); }, 0); }
  };
  const histoire = () => { change = false; suite = filtre ? [filtre] : ['btp', 'agriculture'].filter(c => activites().includes(c)); if (!suite.length) suite = activites().slice(0, 1); if (!ANIME) suite = suite.slice(0, 1); jouer(suite.shift()); };
  const choisirAct = s => { suite = []; change = false; jouer(s); };
  // Pas de 3D possible : la carte simple prend sa place
  const repli = () => { if (!bloc.isConnected || $('plan')) return; relief3d = null; const p = document.querySelector('.projets'); if (p) p.remove(); bloc.outerHTML = blocCarte(); lancerCarte(); };
  const ouvrir = async () => {
    try {
      const opt = { seuil: SEUIL, anime: ANIME, moi: position, texteMoi: t('relMoi'), etape: e => etape(e), toucher: p => { touchee = touchee === p ? '' : p; r.choisir(touchee); fiche(); }, perdu: () => repli(),
        textes: textesCarte(), lieux: cat.lieux.filter(l => l.lo != null), niveau: id => { const l = lieu(id); return act ? +(l.v || '')[cat.cles.indexOf(act)] || 0 : niveauLieuTous(l); }, info: carteInfo, infoMoi: () => { const p = plusPres(); return p ? carteInfo(p.l.id, p.k) : ''; } };
      let x = null; if (navigator.onLine !== false) try { x = await Cartes.vivante(scene, opt); if (!scene.isConnected) { if (x) x.arreter(); return; } } catch { x = null; }
      // Hors ligne ou carte impossible : le relief dessiné, qui n'a pas besoin du réseau
      if (!x) { scene.innerHTML = ''; scene.className = 'rel-scene'; const m = await import('./relief.js'); if (!scene.isConnected) return; x = await m.creer(scene, opt); }
      if (!scene.isConnected) { x.arreter(); return; }
      r = relief3d = x; histoire();
      choix.onchange = () => { filtre = choix.value; choisirAct(filtre); const a = $('activite'); if (a && a.value !== filtre) { a.value = filtre; a.dispatchEvent(new Event('change')); } };
      suivreRelief = () => { if (filtre && filtre !== act) choisirAct(filtre); };
      $('rel-re').onclick = () => { r.rejouer(); histoire(); };
      } catch { repli(); }
  };
  if (!window.IntersectionObserver) return ouvrir();
  const o = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)) { o.disconnect(); ouvrir(); } }, { rootMargin: '120px' }); o.observe(scene);
}
async function lancerCarte() {
  const boite = $('plan'); let choisi = null;
  const donner = () => ({ provinces: cat.provinces.map(p => ({ nom: p.nom, v: niveauProvince(p) })), lieux: cat.lieux.filter(l => l.lo != null).map(l => ({ id: l.id, t: l.t, lo: +l.lo, la: +l.la, v: niveauLieu(l) })), projets: cat.projets || [], textes: { 0: t('niv0'), 1: t('niv1'), 2: t('niv2'), 3: t('niv3') }, vogue: enVogue() });
  const badge = (n, k = 'niv') => `<span class="legende"><span class="n${n}"><i></i>${t(k + n)}</span></span>`;
  const montrer = () => {
    const z = $('choix'); if (!z) return;
    if (!choisi) { z.innerHTML = `<p class="aide">${t('carteP')}</p>`; return; }
    const [type, id] = choisi;
    if (type === 'projet') z.innerHTML = `<div class="choix">${blocProjet(cat.projets.find(p => p.n === id))}<button type="button" class="btn btn-secondary" data-pays>${t('toutPays')}</button></div>`;
    else if (type === 'lieu') { const l = lieu(id), c = l.c && lieu(l.c); z.innerHTML = `<div class="choix"><b>${esc(l.n)}</b><span class="statut">${c ? esc(c.n) + ' · ' : ''}${esc(l.p)}</span>${badge(niveauLieu(l))}<p>${filtre ? esc(nomSecteur(filtre)) : t('toutes')}</p><button type="button" class="btn btn-primary" data-lieu="${esc(l.id)}">${t('ouvrirFiche')}</button></div>`; }
    else { const p = cat.provinces.find(x => x.nom === id), x = filtre && (p.pot || []).find(y => y.s === filtre); z.innerHTML = `<div class="choix"><b>${esc(p.nom)}</b>${badge(niveauProvince(p), 'nivP')}<p>${x ? t('noteP', { s: esc(nomSecteur(filtre)), i: x.i }) : t('verts', { n: verts(p), m: (p.pot || []).length })}</p>${!filtre && (enVogue() || {}).nom === p.nom ? `<p>${t('holoP', { n: nb(p.nb), a: esc(enVogue().noms.join(', ')) })}</p>` : ''}<button type="button" class="btn btn-secondary" data-graphe="${esc(p.nom)}">${t('voirGraphe')}</button></div>`; }
  };
  const choisir = (type, id) => { choisi = [type, id]; montrer(); };
  let c = null;
  $('activite').onchange = e => { filtre = e.target.value; if (c) c.actualiser(); montrer(); suivreRelief(); };
  document.querySelector('.opp').onclick = e => {
    const b = e.target.closest('[data-projet],[data-graphe],[data-pays]'); if (!b) return;
    if (b.dataset.projet) { const p = cat.projets[b.dataset.projet]; choisir('projet', p.n); if (c) c.aller(p.lo, p.la, 7.6); boite.scrollIntoView({ block: 'center', behavior: ANIME ? 'smooth' : 'auto' }); }
    else if (b.dataset.graphe) ouvrirProvince(b.dataset.graphe);
    else { choisi = null; montrer(); if (c) c.pays(); }
  };
  try {
    c = await Cartes.nationale(boite, donner, choisir, textesCarte()).catch(e => { if (e.message === 'webgl' && window.L) return paysSimple(boite, donner, choisir); throw e; });
    if (c && !boite.isConnected) c.remove(); else if (c) { carte = c; c.actualiser(); }
  }
  catch { if (boite.isConnected) boite.innerHTML = `<p class="vide">${t('carteNon')}</p>`; }
}

/* ---- Secteurs ---- */
let infoVolet = 0;
const voletsInfos = () => `<div class="bascule volets" role="group">${['infN', 'infS'].map((k, i) => `<button type="button" data-volet="${i}" aria-pressed="${i === infoVolet}">${t(k)}</button>`).join('')}</div>`;
const brancherVolets = () => document.querySelectorAll('[data-volet]').forEach(b => { b.onclick = () => { if (+b.dataset.volet === infoVolet) return; infoVolet = +b.dataset.volet; vueInfos(true); const n = document.querySelector(`[data-volet="${infoVolet}"]`); if (n) n.focus({ preventScroll: true }); }; });
/* ===================== CE QUI SE FAIT AU GABON, ET CE QU'ON PEUT Y LANCER ===================== */
/* Infos › Réalisations : les principaux projets, avec leur source. #choix/fait/<id> : un projet. #choix/gabon : les 30 activités pour tout le pays. #choix/gabon/<activité> : pourquoi, où, comment. */
Object.assign(T, {
  faS: ['Ce qui se fait au Gabon', 'What is being built in Gabon'], faP: ['Les principaux projets du pays, avec leur source. La liste n\'est pas complète.', 'The country\'s main projects, with their source. The list is not complete.'],
  fa_: ['Tout', 'All'], fa_route: ['Routes et ponts', 'Roads and bridges'], fa_batiment: ['Bâtiments', 'Buildings'], fa_energie: ['Énergie', 'Energy'], fa_mine: ['Mines, usines et ports', 'Mines, plants and ports'], fe1: ['Annoncé', 'Announced'], fe2: ['En chantier', 'Under way'], fe3: ['En service', 'In service'], faN: ['{n} projets', '{n} projects'], faN1: ['1 projet', '1 project'],
  faV: ['Aucun projet relevé pour ce choix. Cela ne veut pas dire qu\'il n\'y en a pas.', 'No project listed for this choice. That does not mean there is none.'], faL: ['Lire la source : {s}', 'Read the source: {s}'], faA: ['Des activités qui peuvent en profiter', 'Businesses that could benefit'], faAp: ['C\'est une piste de l\'application, pas une garantie. Allez voir sur place avant de payer un local.', 'This is a lead from the app, not a guarantee. Go and see before paying for premises.'], faTous: ['Voir les projets du pays', 'See the country\'s projects'],
  gaO: ['Où cherchez-vous ?', 'Where are you looking?'], gaT: ['Dans tout le Gabon', 'All over Gabon'], gaTp: ['Les {n} activités possibles, expliquées', 'The {n} possible businesses, explained'], gaA: ['Activités à lancer au Gabon', 'Businesses to launch in Gabon'], gaAp: ['Pourquoi, où, et ce qu\'il faut surveiller', 'Why, where, and what to watch'], gaQ: ['Chercher une activité', 'Search for a business'], gaQe: ['Exemple : poulet', 'Example: poultry'], gaR: ['Aucune activité avec ce mot.', 'No business with this word.'],
  gs5: ['Très porteuses', 'Very strong'], gs4: ['Porteuses', 'Strong'], gs3: ['Stables', 'Stable'], gs2: ['En ralentissement', 'Slowing down'], g15: ['Très porteuse au Gabon', 'Very strong in Gabon'], g14: ['Porteuse au Gabon', 'Strong in Gabon'], g13: ['Stable au Gabon', 'Stable in Gabon'], g12: ['En ralentissement au Gabon', 'Slowing down in Gabon'],
  gaW: ['Pourquoi', 'Why'], gaL: ['Où la lancer', 'Where to launch it'], gaN: ['Cette activité n\'est pas encore notée par ville.', 'This business is not scored by town yet.'], gaTt: ['Voir toutes les villes', 'See all towns'], gaD: ['Pour commencer', 'To get started'], gaS: ['À surveiller', 'Watch out for'], gaF: ['Des projets qui peuvent aider', 'Projects that could help'], gaFp: ['Un projet proche peut amener des clients. Ce n\'est pas une garantie.', 'A nearby project can bring customers. It is not a guarantee.'], gaPr: ['note de la province', 'province score']
});
let rubs = lire('rubriques'), rubsLe = 0, faType = '', faProv = '', gaMot = '';
async function chargerRubriques() {
  if (rubs && Date.now() - rubsLe < 6e5) return rubs; const { data, error } = await sb.rpc('rubriques'); if (error) { if (rubs) return rubs; throw error; } rubs = data; rubsLe = Date.now(); garder('rubriques', rubs); return rubs;
}
/** Dessine tout de suite avec ce qui est gardé sur le téléphone, puis redessine si le serveur a du neuf. */
function avecRubriques(dessiner, zone) {
  const moi = ++jeton, avant = rubs && JSON.stringify(rubs); if (rubs) dessiner();
  chargerRubriques().then(() => { if (moi === jeton && JSON.stringify(rubs) !== avant) dessiner(); }).catch(e => { const z = zone(); if (moi !== jeton || rubs || !z) return; z.innerHTML = erreurReprise(e, 'rub-re'); $('rub-re').onclick = () => avecRubriques(dessiner, zone); });
}
const lieuFait = x => x.l === x.p || !x.p ? x.l : x.l + ', ' + x.p;
const ligneFait = x => `<a class="cou-l" href="#choix/fait/${encodeURIComponent(x.id)}"><span><b>${esc(x.n[langue])}</b><small>${esc(lieuFait(x))}</small></span>${x.c ? `<span class="kc"><strong>${esc(x.c)}</strong><small>${esc(x.u[langue] || '')}</small></span>` : ''}${ic('droite')}</a>`;
const depuisInfos = () => { document.querySelectorAll('#vue .page-v').forEach(p => p.addEventListener('click', e => { if (!e.target.closest('a[href^="#choix/"]')) return; hauteurs[location.hash] = scrollY; if (onglet === 'infos') venuInfos = '1'; })); };
function voletFaits(entre) {
  poser(`<h2 class="titre">${t('infos')}</h2><p class="sous">${t('faS')}</p>${voletsInfos()}<p class="aide">${t('faP')}</p>
  <div class="field"><label for="fa-prov">${t('provL')}</label><select id="fa-prov"><option value="">${t('toutesProv')}</option>${cat.provinces.map(p => `<option ${p.nom === faProv ? 'selected' : ''}>${esc(p.nom)}</option>`).join('')}</select></div>
  <div class="quartiers glisse" id="fa-type">${['', 'route', 'batiment', 'energie', 'mine'].map(y => `<button type="button" class="puce ${y === faType ? 'ouvert' : ''}" data-fa="${y}" aria-pressed="${y === faType}">${t('fa_' + y)}</button>`).join('')}</div><div class="vd cou fa" id="l-faits"><p class="aide fa-v">${t('chargement')}</p></div>`, entre); brancherVolets(); depuisInfos();
  const dessiner = () => {
    const z = $('l-faits'); if (!z) return; const l = rubs.faits.filter(x => (!faType || x.y === faType) && (!faProv || x.p === faProv));
    z.innerHTML = [3, 2, 1].map(e => { const q = l.filter(x => x.e === e); return q.length ? `<section class="vd-f fa-${e}"><div class="cou-t"><h3>${t('fe' + e)}</h3><span>${q.length > 1 ? t('faN', { n: q.length }) : t('faN1')}</span></div>${q.map(ligneFait).join('')}</section>` : ''; }).join('') || `<p class="aide fa-v">${t('faV')}</p>`;
  };
  const bouger = () => { dessiner(); [...$('l-faits').children].forEach((x, i) => animer(x, [{ transform: 'translateY(60px)' }, { transform: 'none' }], 1000, i * 110, POSE)); };
  avecRubriques(dessiner, () => $('l-faits')); $('fa-prov').onchange = e => { faProv = e.target.value; if (rubs) bouger(); };
  $('fa-type').onclick = e => { const b = e.target.closest('[data-fa]'); if (!b) return; faType = b.dataset.fa; $('fa-type').querySelectorAll('button').forEach(x => { const o = x === b; x.classList.toggle('ouvert', o); x.setAttribute('aria-pressed', o); }); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: ANIME ? 'smooth' : 'auto' }); if (rubs) bouger(); };
}
/** En-tête uni, sans photo : une photo d'un autre endroit tromperait sur le projet. */
function enteteUni(classe, html) { const g = document.querySelector('#vue .f-tete:not(.f-avant)'); if (!g) return; g.classList.add('uni', classe); g.querySelector('.txt').insertAdjacentHTML('afterbegin', html); g.querySelectorAll('.cols').forEach(x => x.classList.add('vu')); }
const retourSimple = () => { $('b-retour').onclick = () => { if (venuInfos) onglet = 'infos'; history.length > 1 ? history.back() : location.hash = ''; }; };
function vueFait(id, entre) {
  const dessiner = () => {
    const x = rubs.faits.find(f => f.id === id); if (!x) { location.replace('#choix/faits'); return; }
    poser(`${boutonRetour()}<h2 class="titre">${esc(x.n[langue])}</h2><p class="sous">${esc(lieuFait(x))}</p><ol class="fa-pas">${[1, 2, 3].map(e => `<li class="${e <= x.e ? 'o' : ''}" ${e === x.e ? 'aria-current="step"' : ''}>${t('fe' + e)}</li>`).join('')}</ol>
    <p class="fa-d">${esc(x.d[langue])}</p><p class="fa-q">${esc(x.q[langue])}</p><a class="lien fa-s" href="${esc(x.h)}" target="_blank" rel="noopener">${t('faL', { s: esc(x.s) })}</a>
    <section class="fa-b"><h3>${t('faA')}</h3><div class="options lignes">${x.a.map(s => ligneN('#choix/gabon/' + encodeURIComponent(s), nomSecteur(s))).join('')}</div><p class="aide">${t('faAp')}</p></section>
    ${cat.admin ? `<div class="field"><label for="fa-etat">État du projet (vous seul voyez ce choix)</label><select id="fa-etat">${[1, 2, 3].map(e => `<option value="${e}" ${e === x.e ? 'selected' : ''}>${t('fe' + e)}</option>`).join('')}<option value="0">Retirer de la liste</option></select></div>` : ''}`, entre); retourSimple(); depuisInfos();
    enteteUni('uni-' + x.e, x.c ? `<span class="fa-g">${esc(x.c)}</span><span class="fa-u">${esc(x.u[langue] || '')}</span>` : '');
    if ($('fa-etat')) $('fa-etat').onchange = async e => { const v = +e.target.value, { error } = await sb.rpc('admin_realisation', { p_id: id, p_etat: v || x.e, p_actif: v > 0 }); if (error) { toast(t(code(error))); e.target.value = x.e; return; } toast(v ? 'État changé pour tout le monde.' : 'Projet retiré de la liste.'); rubsLe = 0; await chargerRubriques().catch(() => {}); if (v) vueFait(id, false); else $('b-retour').click(); };
  };
  if (!rubs) poser(`${boutonRetour()}<h2 class="titre">${t('faS')}</h2><p class="aide" id="fa-att">${t('chargement')}</p>`, entre), retourSimple(); avecRubriques(dessiner, () => $('fa-att'));
}
function vueGabon(s, entre) {
  if (!s) {
    poser(`${boutonRetour()}<h2 class="titre">${t('gaA')}</h2><p class="sous">${t('gaAp')}</p><input class="recherche" id="ga-q" type="search" enterkeyhint="search" autocomplete="off" placeholder="${t('gaQe')}" aria-label="${t('gaQ')}" value="${esc(gaMot)}"><div id="ga-l"></div>`, entre); retourSimple(); depuisInfos();
    const lister = () => { const q = sansAccent(gaMot.trim()), l = secteurs.filter(x => !q || sansAccent(x.nom + ' ' + x.nom_en + ' ' + x.explication).includes(q)).sort((a, b) => nomSecteur(a.code).localeCompare(nomSecteur(b.code), langue ? 'en' : 'fr')); $('ga-l').innerHTML = [5, 4, 3, 2].map(n => { const z = l.filter(x => Math.max(2, x.tendance) === n); return z.length ? `<section class="ga-g"><div><h3>${t('gs' + n)}</h3>${colonnes(n)}</div><div class="options lignes">${z.map(x => ligneN('#choix/gabon/' + encodeURIComponent(x.code), nomSecteur(x.code), esc(x.explication))).join('')}</div></section>` : ''; }).join('') || `<p class="vide">${t('gaR')}</p>`; $('ga-l').querySelectorAll('.cols').forEach(x => x.classList.add('vu')); };
    lister(); $('ga-q').oninput = e => { gaMot = e.target.value; lister(); }; return;
  }
  const x = secteurs.find(q => q.code === s); if (!x) { location.replace('#choix/gabon'); return; }
  const i = cat.cles ? cat.cles.indexOf(s) : -1, pop = Object.fromEntries(cat.provinces.map(p => [p.nom, +p.population])), villes = i < 0 ? [] : cat.lieux.filter(l => l.t === 'ville' && +(l.v || '')[i]), n = Math.max(2, x.tendance);
  poser(`${boutonRetour()}<h2 class="titre">${esc(nomSecteur(s))}</h2><p class="sous">${t('g1' + n)}</p><section class="fa-b un"><h3>${t('gaW')}</h3><p>${esc(x.explication)}</p><small>${esc(x.source)}, ${esc(x.date_source)}</small></section>
  <section class="fa-b"><h3>${t('gaL')}</h3>${villes.length ? `<div id="ga-v"></div><a class="btn btn-primary large bouton-lien" href="#choix/act/${encodeURIComponent(s)}">${t('gaTt')}</a>` : `<p>${t('gaN')}</p>`}</section><div id="ga-s"></div>`, entre); retourSimple(); depuisInfos(); enteteUni('uni-g', colonnes(n));
  if (villes.length) {
    const cle = JSON.stringify({ p_secteur: s }); let q = classements[cle] && classements[cle].d; const page = document.querySelector('#vue .page-v');
    const top = () => { const z = $('ga-v'); if (!z) return; z.innerHTML = [...villes].sort((a, b) => { const k = q || {}, u = k[a.id] || [0, 0], w = k[b.id] || [0, 0]; return b.v[i] - a.v[i] || w[1] - u[1] || w[0] - u[0] || (b.k ? 1 : 0) - (a.k ? 1 : 0) || pop[b.p] - pop[a.p] || a.n.localeCompare(b.n, 'fr'); }).slice(0, 3).map(l => { const k = q && q[l.id]; return `<a class="cou-l" href="#lieu=${encodeURIComponent(l.id)}"><i class="pt cou-${l.v[i]}"></i><span><b>${esc(l.n)}</b><small>${t('vd' + l.v[i])}${k && !k[1] ? ', ' + t('gaPr') : ''}</small></span>${k ? `<strong>${pc(k[0])}</strong>` : LOQUET}${ic('droite')}</a>`; }).join(''); };
    top(); $('ga-v').onclick = e => { if (e.target.closest('a')) { rech = { ...rechVide(), act: s }; vdChoix = { s, de: s }; } }; classer({ p_secteur: s }).then(d => { if (d && page && page.isConnected && !q) { q = d; top(); } }).catch(() => {});
  }
  avecRubriques(() => {
    const z = $('ga-s'); if (!z) return; const g = (rubs.guide || {})[s], l = rubs.faits.filter(f => f.e > 1 && f.a.includes(s)).slice(0, 3);
    z.innerHTML = (g ? `<section class="fa-b"><h3>${t('gaD')}</h3><p>${esc(g.d[langue])}</p></section><section class="fa-b"><h3>${t('gaS')}</h3><p>${esc(g.r[langue])}</p>${g.g[langue] ? `<small>${esc(g.g[langue])}</small>` : ''}</section>` : '') + (l.length ? `<section class="fa-b"><h3>${t('gaF')}</h3>${l.map(ligneFait).join('')}<small>${t('gaFp')}</small></section>` : '');
  }, () => null);
}
/* ---- Infos relevées sur les sites officiels ---- */
let infosNeuves = [], infos = lire('infos'), infoVue = +(lire('infoVue') || 0), infoAvant = infoVue, infoType = '', infoOu = lire('infoOu') || '', releve = false;
/* ---- Tri des infos : une seule carte par sujet, et seulement ce qui sert à investir ---- */
/* Écartées de la liste principale : la vie politique et sociale, les coupures, les visites protocolaires. Elles restent dans « Autres nouvelles ». */
const INFO_HORS = /violations|dialogue social|arbitrage|mediateur|sabotage|interruption d.eau|prives? d.eau|anciens agents|sciences sociales|insalubrite|levee des couleurs|visite de terrain|agasa|elus locaux|merite d.etre racontee|ferie|paralysie|vandalisme|personnel naviguant|fixe le cap|culture de l.epargne|chantiers de l.ustm|aider les menages|ministre de l.enseignement/;
const INFO_VIDES = new Set('gabon gabonais gabonaise gabonaises national nationale gouvernement ministre ministere president presidentiel presidentielle republique chef etat oligui nguema brice clotaire projet projets travaux chantier chantiers nouveau nouvelle nouveaux nouvelles pour dans avec sans vers plus moins entre apres avant leur leurs cette ces des les une aux sur par est sont ses son qui que dont fait place mise met mettre lance lancent lancer lancement inaugure inauguree inauguration inaugurera officiellement economie economique economiques secteur filiere developpement production produit local locale locaux pays milliards millions milliard fcfa francs premier premiers premiere annonce annonces annoncee annonces renforcer accelerer accelere service services point mercredi janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre province provinciale ville urbain urbaine urbaines visite visiter grand grande transport transports energie agriculture agricole commerce infrastructures routieres formation emploi emplois emplois societe tourisme investissement investissements prive souverainete alimentaire strategie strategique strategic horizon rapport programme rehabilitation logement logements infrastructure innovation cooperation annees jours amenagement accord cadre moderne modernes officielle prix cout couts reduire acces'.split(' '));
const INFO_MEMES = [[/kingu[a-z]*|hydroelectrique|barrage/, 'kinguele'], [/poulets?|poussins?|avicoles?|aviculture|poufa/, 'poulet'], [/petrolier[es]*|petrole/, 'petrole'], [/onef|observatoire/, 'onef'], [/foire|forum/, 'foire'], [/parcelles?|foncier|fonciere|fonciers/, 'parcelle'], [/marches?/, 'marche'], [/compteurs?/, 'compteur'], [/bancaires?/, 'bancaire'], [/voiries?|voies|routes/, 'voirie'], [/construction/, 'construction'], [/touristique/, 'destination'], [/sni/, 'sni'], [/pncd/, 'pncd'], [/fmct/, 'fmct'], [/taxi|taxis/, 'taxi'], [/cnt|bus/, 'cnt']];
const infoNet = s => sansAccent(s).replace(/koula-moutou/g, 'koulamoutou').replace(/lastourville/g, 'lastoursville').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1v$2').replace(/[’']/g, ' ');
function infoMots(x, lieuxNoms) {
  const m = new Set(); for (let w of infoNet(x.t).split(/[^a-z0-9]+/)) { if (lieuxNoms.has(w)) continue; const r = INFO_MEMES.find(r => new RegExp('^(?:' + r[0].source + ')$').test(w)); if (r) { m.add(r[1]); continue; } if (/^\d+$/.test(w) ? w.length < 3 || /^20\d\d$/.test(w) || /^0+$/.test(w) : w.length < 4 || INFO_VIDES.has(w)) continue; m.add(w.length > 5 ? w.replace(/s$/, '') : w); } return m;
}
/** Range les informations par sujet. Chaque sujet : l'article le plus utile, les autres sources, les villes et la province citées. */
function sujetsInfos(liste, lieux) {
  const villes = lieux.filter(l => l.t === 'ville').map(l => ({ n: l.n, p: l.p, r: new RegExp('(^|[^a-z])' + infoNet(l.n).replace(/[- ]/g, '[- ]?') + '($|[^a-z])') }));
  const noms = new Set(lieux.flatMap(l => (l.t === 'ville' ? infoNet(l.n) + ' ' : '') + infoNet(l.p)).join(' ').split(/[- ]/).filter(w => w.length > 3));
  const propres = x => new Set((x.t.replace(/(^|[:.!?«–/]\s*)\S+/g, '$1').match(/(^|[\s’'-])\p{Lu}\p{Ll}[\p{L}-]{4,}/gu) || []).map(w => infoNet(w).replace(/^[\s-]+/, '').replace(/s$/, '')));
  const l = liste.map(x => { const s = infoNet(x.t), v = villes.filter(z => z.r.test(s) && (!x.p || z.p === x.p)); return { x, s, v: v.map(z => z.n), p: x.p || (new Set(v.map(z => z.p)).size === 1 ? v[0].p : null), m: infoMots(x, noms), n: propres(x), j: +new Date(x.d) / 864e5 }; });
  const nb = {}; l.forEach(a => a.m.forEach(w => { nb[w] = (nb[w] || 0) + 1; })); const poids = w => 1 / Math.sqrt(1 + (nb[w] || 1) / 6);
  const proches = (a, b) => {
    if (a.x.y === 'appel' || b.x.y === 'appel' || a.x.e || b.x.e) return 0;
    if (a.p && b.p && a.p !== b.p || Math.abs(a.j - b.j) > 14 || a.x.x && b.x.x && a.x.x !== b.x.x) return 0; if (a.v.length && b.v.length && !a.v.some(z => b.v.includes(z))) return 0;
    let c = 0, k = 0, ta = 0, tb = 0; a.m.forEach(w => { const p = poids(w); ta += p; if (b.m.has(w)) { c += p; k++; } }); b.m.forEach(w => { tb += poids(w); }); const s = c / Math.min(ta, tb);
    if (['kinguele', 'onef', 'compteur'].some(w => a.m.has(w) && b.m.has(w))) return 2; if (a.m.has('poulet') && b.m.has('poulet') && !a.p === !b.p) return 2;
    if ([...a.m].some(w => b.m.has(w) && nb[w] < 7 && a.n.has(w) && b.n.has(w))) return Math.max(s, .5);
    return s >= .3 && (k > 1 || k && a.v.length && b.v.length) ? s : 0;
  };
  const g = [];
  l.sort((a, b) => a.j - b.j).forEach(a => { let m = null, q = 0; g.forEach(z => { const s = Math.max(...z.l.map(b => proches(a, b))); if (s > q && a.j - z.l[0].j < 21 && z.l.every(b => !(a.p && b.p && a.p !== b.p))) { q = s; m = z; } }); m ? m.l.push(a) : g.push({ l: [a] }); });
  const jour0 = Date.now() / 864e5;
  return g.map(z => {
    const bons = z.l.filter(a => a.x.y !== 'actualite' && !INFO_HORS.test(a.s)), utile = bons.length > 0, c = (utile ? bons : z.l).slice().sort((a, b) => !!b.x.x - !!a.x.x || b.x.o - a.x.o || b.j - a.j), t0 = c[0].x, u = z.l.map(a => a.x);
    const s = { x: t0, id: t0.id, ids: u.map(x => x.id), utile, p: (z.l.find(a => a.p) || {}).p || null, v: [...new Set(z.l.flatMap(a => a.v))], y: t0.x || c.some(a => a.x.y === 'terrain') ? 'terrain' : t0.y === 'appel' ? 'projet' : t0.y, vu: Math.min(...u.map(x => +new Date(x.v))), d: Math.max(...z.l.map(a => a.j)) };
    s.src = []; u.slice().sort((a, b) => b.o - a.o || new Date(b.d) - new Date(a.d)).forEach(x => { if (x.id !== t0.id && x.s !== t0.s && !s.src.some(k => k.s === x.s)) s.src.push(x); });
    s.note = (t0.x ? 8 : 0) + (t0.e || t0.y === 'appel' ? 6 : 0) + (s.y === 'terrain' ? 2 : 0) + Math.min(s.src.length, 4) + (/\d/.test(t0.t) ? 1 : 0) + (s.p ? 1.5 : 0) - (jour0 - s.d) / 7; return s;
  }).sort((a, b) => b.note - a.note);
}
let sujetsDe = null, sujetsL = [];
const sujets = () => { if (!infos || !cat) return []; if (sujetsDe !== infos) { sujetsL = sujetsInfos(infos.infos, cat.lieux); sujetsDe = infos; } return sujetsL; };
const nbNouv = () => !infoVue ? 0 : sujets().filter(s => s.utile && s.vu > infoVue).length;
const jour = d => new Date(d).toLocaleDateString(langue ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Libreville' });
const heure = d => new Date(d).toLocaleString(langue ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Libreville' });
async function chargerInfos() { const { data, error } = await sb.rpc('infos'); if (error) throw error; const avant = infos && new Set(infos.infos.map(x => x.id)); infos = data; garder('infos', infos); infosNeuves = avant ? sujets().filter(s => s.utile && s.ids.every(i => !avant.has(i)) && Date.now() / 864e5 - s.d < 7).map(s => s.x) : []; return infosNeuves.length; }
/** À chaque connexion et sur demande : le serveur relit les sites (une fois par quart d'heure au plus), puis l'appli recharge la liste. */
async function releverInfos(demande) {
  if (releve || !sb || !session) return; releve = true; majInfos();
  let ok = false, n = 0;
  try {
    if (!infos) await chargerInfos();
    const { data, error } = await sb.functions.invoke('infos-officielles', { body: {} });
    if (session) { n = await chargerInfos(); ok = !error && !(data && data.erreur); }
  } catch { ok = false; }
  releve = false; if (!session) return;
  if (n && !surInfos()) annoncerInfos(); else if (demande || n) toast(ok || n ? (n ? t('infN', { n }) : t('inf0')) : t('infKo'));
  montrerInfos();
}
const surInfos = () => onglet === 'infos' && !idLieu() && !location.hash;
function montrerInfos() {
  if (onglet === 'infos' && !infoVolet && !location.hash && cat && position) { if (!document.querySelector('#averifier form[data-touche]')) vueInfos(false); } else majPastille();
}
/** Bandeau en haut de l'écran : la dernière nouveauté, sa source, et un bouton pour ouvrir les infos. */
function annoncerInfos() {
  const x = infosNeuves[0], n = infosNeuves.length; if (!x) return;
  fermerAnnonce();
  document.body.insertAdjacentHTML('beforeend', `<aside id="annonce" role="status"><button type="button" class="voir"><small>${ic('infos')}${n > 1 ? t('infA2', { n }) : t('infA')} · ${esc(x.s)}</small><b>${esc(x.t)}</b></button><button type="button" class="fermer" aria-label="${t('fermer')}">×</button></aside>`);
  const a = $('annonce'); a.querySelector('.fermer').onclick = fermerAnnonce;
  a.querySelector('.voir').onclick = () => { fermerAnnonce(); infoType = ''; infoVolet = 0; onglet = 'infos'; scrollTo(0, 0); if (location.hash) location.hash = ''; else afficher(); };
}
function fermerAnnonce() { const a = $('annonce'); if (a) a.remove(); }
/** Tant que l'appli est ouverte : on regarde toutes les 5 minutes, et au retour dans l'appli, si le serveur a trouvé du nouveau. */
let veilleLe = Date.now();
async function veillerInfos() {
  if (document.hidden || releve || !sb || !session || !cat || !infos || Date.now() - veilleLe < 60000) return; veilleLe = Date.now();
  try { if (await chargerInfos() && session) { if (surInfos()) toast(t('infN', { n: infosNeuves.length })); else annoncerInfos(); montrerInfos(); } } catch { /* réseau : on réessaie au prochain passage */ }
}
setInterval(veillerInfos, 300000);
document.addEventListener('visibilitychange', veillerInfos);
function majPastille() { const b = document.querySelector('[data-onglet=infos]'); if (!b) return; const p = b.querySelector('.pastille'), n = nbNouv(); if (p) p.remove(); if (n) b.insertAdjacentHTML('beforeend', `<em class="pastille">${n > 9 ? '9+' : n}</em>`); }
function majInfos() { const b = $('b-infos'); if (!b) return; b.disabled = releve; b.textContent = t(releve ? 'infC' : 'infB'); }
function carteInfo(s) {
  const x = s.x, ou = s.v.length ? s.v.slice(0, 3).join(', ') : s.p || t('toutesProv');
  return `<article class="info"><div class="tete"><span class="genre${x.y === 'appel' ? ' ap' : ''}">${t('y' + (x.y === 'appel' ? 'appel' : s.y))}</span>${infoAvant && s.vu > infoAvant ? `<span class="neuf">${t('nouveau')}</span>` : ''}</div><a href="${esc(x.l)}" target="_blank" rel="noopener">${esc(x.t)}</a>${x.x ? `<p class="prixc">${t('prixCite', { p: nb(x.x) })}</p>` : ''}${x.e ? `<p class="prixc">${t('avantLe', { d: jour(x.e) })}</p>` : ''}<small>${esc(ou)}. ${esc(x.s)}, ${t(x.o ? 'officielS' : 'presse').toLowerCase()}, ${jour(x.d)}</small>${s.src.length ? `<details class="suite aussi"><summary class="lien">${t(s.src.length > 1 ? 'infAu' : 'infAu1', { n: s.src.length })}</summary><ul>${s.src.map(y => `<li><a href="${esc(y.l)}" target="_blank" rel="noopener">${esc(y.s)}</a><small>${esc(y.t)}</small></li>`).join('')}</ul></details>` : ''}${cat.admin ? `<button type="button" class="lien" data-masquer="${s.ids.join()}">Masquer</button>` : ''}</article>`;
}
function vueInfos(entre) {
  fermerAnnonce(); if (infoVolet) return voletFaits(entre);
  if (infos) { const m = Math.max(infoVue, ...infos.infos.map(x => +new Date(x.v))); if (m > infoVue) { infoAvant = infoVue; infoVue = m; garder('infoVue', m); } }
  majPastille();
  const ville = () => cat.lieux.find(l => l.id === infoOu), prov = () => { const v = ville(); return v ? v.p : cat.provinces.some(p => p.nom === infoOu) ? infoOu : ''; };
  const bloc = (titre, l, max, vide, seul) => l.length || vide ? `<section class="inf-b${seul ? ' seul' : ''}"><h3>${esc(titre)}</h3>${l.length ? l.slice(0, max).map(carteInfo).join('') : `<p class="aide">${vide}</p>`}${l.length > max ? `<div hidden>${l.slice(max).map(carteInfo).join('')}</div><button type="button" class="btn btn-secondary" data-suite>${t('chaPlus', { n: l.length - max })}</button>` : ''}</section>` : '';
  const liste = () => {
    if (!infos) return `<p class="vide">${t('chargement')}</p>`;
    const v = ville(), p = prov(), tous = sujets(), l = tous.filter(s => s.utile && (!infoType || s.y === infoType)); let h;
    if (p) {
      const ici = v ? l.filter(s => s.v.includes(v.n)) : [], pr = l.filter(s => s.p === p && !ici.includes(s));
      h = (v ? bloc(v.n, ici, 5, t('infRien', { l: esc(v.n) })) : '') + bloc(t('infPr', { p }), pr, 5, t('infRien', { l: esc(p) })) + (v ? `<div class="options lignes">${ligneN('#choix/ville/' + encodeURIComponent(v.id), t('infVoir', { l: v.n }))}</div>` : '') + bloc(t('infPays'), l.filter(s => !s.p), 3);
    } else h = (infoType ? [infoType] : ['terrain', 'projet', 'economie']).map(y => bloc(t(y === 'economie' ? 'infEco' : 'y' + y), l.filter(s => s.y === y), infoType ? 8 : 3, infoType ? t('infVide') : '', 1)).join('') || `<p class="vide">${t('infVide')}</p>`;
    const reste = infoType ? [] : tous.filter(s => !s.utile && (!p || s.p === p)).sort((a, b) => b.d - a.d);
    return h + (reste.length ? `<details class="suite"><summary class="lien">${t('infReste', { n: reste.length })}</summary>${reste.slice(0, 20).map(carteInfo).join('')}</details>` : '');
  };
  const av = cat.admin && infos && infos.averifier || [];
  poser(`${note()}<h2 class="titre">${t('infT')}</h2>${voletsInfos()}
  ${av.length ? `<section id="averifier"><h3 class="sec">Prix repérés à vérifier (${av.length})</h3><p class="aide">Vous seul voyez ce bloc. Lisez l'article, puis publiez : le prix remplacera celui de la même zone dans l'application.</p>${av.map(x => `<form class="carte form" data-prix="${x.id}"><p style="margin:0 0 8px"><a href="${esc(x.l)}" target="_blank" rel="noopener">${esc(x.t)}</a><br><small class="aide">${esc(x.s)} · ${jour(x.d)}</small></p><div class="field"><label for="v-p${x.id}">Province</label><select id="v-p${x.id}" name="p" required><option value="">Choisir</option>${cat.provinces.map(p => `<option ${p.nom === x.p ? 'selected' : ''}>${esc(p.nom)}</option>`).join('')}</select></div><div class="field"><label for="v-z${x.id}">Zone ou quartier</label><input id="v-z${x.id}" name="z" required maxlength="80" list="zones-prix"></div><div class="field"><label for="v-x${x.id}">Prix (FCFA/m²)</label><input id="v-x${x.id}" name="x" type="number" min="100" max="1000000" required value="${x.x}"></div><button class="btn btn-primary">Publier ce prix</button> <button type="button" class="btn btn-secondary" data-ignorer="${x.id}">Ignorer</button></form>`).join('')}<datalist id="zones-prix">${cat.provinces.flatMap(p => (p.prix || []).filter(z => z.t !== 'regularisation')).map(z => `<option value="${esc(z.z)}">`).join('')}</datalist></section>` : ''}
  <div class="field"><label for="i-ou">${t('infOu')}</label><select id="i-ou"><option value="">${t('toutesProv')}</option>${cat.provinces.map(p => `<optgroup label="${esc(p.nom)}"><option value="${esc(p.nom)}" ${p.nom === infoOu ? 'selected' : ''}>${t('infTte', { p: esc(p.nom) })}</option>${cat.lieux.filter(l => l.p === p.nom && l.t === 'ville').sort((a, b) => a.n.localeCompare(b.n, 'fr')).map(l => `<option value="${esc(l.id)}" ${l.id === infoOu ? 'selected' : ''}>${esc(l.n)}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <div class="quartiers" id="genres">${['', 'terrain', 'projet', 'economie'].map(y => `<button type="button" class="puce ${y === infoType ? 'ouvert' : ''}" data-genre="${y}" aria-pressed="${y === infoType}">${t(y ? 'y' + y : 'yTout')}</button>`).join('')}</div>
  <div id="l-infos">${liste()}</div>
  <p class="aide" style="margin-top:22px">${t('infP')} ${infos && infos.derniere ? t('infL', { d: heure(infos.derniere) }) + '.' : ''}</p><button type="button" class="btn btn-secondary" id="b-infos"></button>
  ${infos && infos.sources.length ? `<details class="suite"><summary class="lien">${t('sourcesT')}</summary><ul class="aide">${infos.sources.map(s => `<li>${esc(s.n)} (${t(s.o ? 'officielS' : 'presse').toLowerCase()})${s.ok ? '' : ' : ' + t('sNon')}</li>`).join('')}</ul></details>` : ''}`, entre);
  brancherVolets(); majInfos(); $('b-infos').onclick = () => releverInfos(true);
  $('genres').onclick = e => { const b = e.target.closest('[data-genre]'); if (!b) return; infoType = b.dataset.genre; $('genres').querySelectorAll('button').forEach(x => { const o = x === b; x.classList.toggle('ouvert', o); x.setAttribute('aria-pressed', o); }); $('l-infos').innerHTML = liste(); };
  $('i-ou').onchange = e => { infoOu = e.target.value; garder('infoOu', infoOu); $('l-infos').innerHTML = liste(); };
  $('l-infos').addEventListener('click', e => { const k = e.target.closest('.lignes a'); if (k) venuInfos = '1'; const b = e.target.closest('[data-suite]'); if (!b) return; const d = b.previousElementSibling; d.hidden = false; b.remove(); const a = d.querySelector('a'); if (a) a.focus({ preventScroll: true }); });
  if (!cat.admin) return;
  const agir = async (q, ok) => { const { error } = await q; toast(error ? (/DEJA_TRAITE/.test(error.message) ? 'Ce prix a déjà été traité.' : t(code(error))) : ok); try { await Promise.all([chargerInfos(), chargerCatalogue()]); } catch { /* réseau */ } if (onglet === 'infos' && !idLieu() && cat) vueInfos(false); };
  $('l-infos').onclick = e => { const b = e.target.closest('[data-masquer]'); if (b) { b.disabled = true; agir(Promise.all(b.dataset.masquer.split(',').map(i => sb.rpc('admin_masquer_info', { p_id: +i }))).then(r => ({ error: (r.find(x => x.error) || {}).error })), 'Information masquée pour tout le monde.'); } };
  document.querySelectorAll('[data-prix]').forEach(f => { f.oninput = () => { f.dataset.touche = 1; }; f.onsubmit = e => { e.preventDefault(); f.querySelectorAll('button').forEach(b => { b.disabled = true; }); agir(sb.rpc('admin_prix', { p_id: +f.dataset.prix, p_ok: true, p_province: f.p.value, p_zone: f.z.value.trim(), p_prix: +f.x.value }), 'Prix publié dans l\'application.'); }; });
  document.querySelectorAll('[data-ignorer]').forEach(b => { b.onclick = () => { b.disabled = true; agir(sb.rpc('admin_prix', { p_id: +b.dataset.ignorer, p_ok: false }), 'Prix ignoré.'); }; });
}

/* ---- Clients (administrateur) ---- */
let clients = null, clientFiltre = '', clientQ = '';
const telLisible = v => { if (/^invite/.test(v)) return 'Invité ' + String(v).slice(7, 11).toUpperCase(); const m = String(v).match(/^(?:241|0)(\d{2})(\d{2})(\d{2})(\d{2})$/); return m ? '0' + m.slice(1).join(' ') : '+' + v; };
const etatClient = c => c.invite ? 'invite' : +c.paye > 0 ? 'paye' : c.attente ? 'attente' : c.lieux.length || (c.forfaits || []).length ? 'gratuit' : 'rien';
const ETATS = { paye: 'A payé', attente: 'Paiement à vérifier', gratuit: 'A consulté sans payer', rien: 'Compte créé, rien consulté', invite: 'Invité, essai gratuit' };
function carteClient(c) {
  const e = etatClient(c);
  return `<article class="client"><div class="tete"><b>${esc(c.nom || telLisible(c.tel))}</b><span class="etat ${e}">${ETATS[e]}</span></div>
  ${c.nom || +c.paye ? `<p>${[c.nom ? esc(telLisible(c.tel)) : '', +c.paye ? `<strong>${nb(c.paye)} FCFA payés</strong>` : ''].filter(Boolean).join(' · ')}</p>` : ''}
  <small>Compte créé le ${heure(c.cree)}<br>Dernière visite : ${c.vu ? heure(c.vu) : 'inconnue'}${c.visites > 1 ? ` · ${nb(c.visites)} visites` : ''}</small>
  ${c.lieux.length ? `<details class="suite"><summary class="lien">${c.lieux.length} lieu${c.lieux.length > 1 ? 'x' : ''} consulté${c.lieux.length > 1 ? 's' : ''}</summary><ul>${c.lieux.map(l => `<li><b>${esc(l.n)}</b> (${esc(l.p)})<br><small>${heure(l.le)} · ${l.m ? nb(l.m) + ' FCFA' + (l.f ? ' · ' + esc(l.f) : '') + (l.t && l.t.slice(-8) !== c.tel.slice(-8) ? ' · payé avec ' + esc(telLisible(l.t)) : '') : 'gratuit'}</small></li>`).join('')}</ul></details>` : ''}
  ${(c.forfaits || []).length ? `<details class="suite"><summary class="lien">${c.forfaits.length} forfait${c.forfaits.length > 1 ? 's' : ''}</summary><ul>${c.forfaits.map(x => `<li><b>${esc(x.n)}</b> · ${x.en_cours ? 'en cours' : x.debut ? 'terminé' : 'pas encore commencé'}<br><small>${x.m == null ? heure(x.debut) + ' · gratuit' : `${heure(x.le)} · ${nb(x.m)} FCFA · ${esc(x.f)}`}${x.t && x.t.slice(-8) !== c.tel.slice(-8) ? ' · payé avec ' + esc(telLisible(x.t)) : ''}${x.debut ? `<br>${x.lieux.length ? 'Lieux vus : ' + esc(x.lieux.join(', ')) : 'Aucun lieu vu'} · ${x.pdf} PDF` : ''}</small></li>`).join('')}</ul></details>` : ''}
  ${c.invite ? '' : `<div class="btns"><a class="btn btn-secondary" href="tel:+${esc(c.tel)}">Appeler</a><a class="btn btn-secondary" target="_blank" rel="noopener" href="https://wa.me/${esc(c.tel)}">WhatsApp</a></div>`}</article>`;
}
async function vueClients(entre) {
  const dessiner = e => {
    const n = k => clients.filter(c => etatClient(c) === k).length;
    const liste = () => { const q = sansAccent(clientQ.trim()), ch = q.replace(/\D/g, '').replace(/^0/, ''); const l = clients.filter(c => (!clientFiltre || etatClient(c) === clientFiltre) && (!q || sansAccent(c.nom || '').includes(q) || (ch.length > 1 && c.tel.includes(ch)))); return l.length ? l.map(carteClient).join('') : `<p class="vide">Aucun compte pour ce choix.</p>`; };
    poser(`${note()}<h2 class="titre">Clients</h2><p class="sous">Toutes les personnes qui ont créé un compte. Vous seul voyez cette rubrique.</p><div id="l-alarmes"></div><div id="l-idees"></div>
    <div class="duo" style="margin:0 0 18px"><div class="kpi"><b>${nb(clients.length - n('invite'))}</b><span>comptes créés</span></div><div class="kpi"><b>${nb(n('paye'))}</b><span>ont payé</span></div><div class="kpi"><b>${nb(n('gratuit') + n('rien') + n('attente'))}</b><span>n'ont pas encore payé</span></div><div class="kpi"><b>${nb(clients.reduce((a, c) => a + +c.paye, 0))}</b><span>FCFA payés</span></div></div>
    <input class="recherche" id="q-client" type="search" placeholder="Chercher un numéro" aria-label="Chercher un numéro" value="${esc(clientQ)}">
    <div class="quartiers" id="f-client">${[['', 'Tous', clients.length], ...Object.keys(ETATS).map(k => [k, ETATS[k], n(k)])].filter(x => !x[0] || x[2] || x[0] === clientFiltre).map(([k, x, q]) => `<button type="button" class="puce ${k === clientFiltre ? 'ouvert' : ''}" data-f="${k}" aria-pressed="${k === clientFiltre}">${x} (${q})</button>`).join('')}</div>
    <div id="l-clients">${liste()}</div>`, e); chargerIdees(); chargerAlarmes();
    $('q-client').oninput = x => { clientQ = x.target.value; $('l-clients').innerHTML = liste(); };
    $('f-client').onclick = x => { const b = x.target.closest('[data-f]'); if (!b) return; clientFiltre = b.dataset.f; $('f-client').querySelectorAll('button').forEach(y => { y.classList.toggle('ouvert', y === b); y.setAttribute('aria-pressed', y === b); }); $('l-clients').innerHTML = liste(); };
  };
  if (clients) dessiner(entre); else poser(`<h2 class="titre">Clients</h2><p class="vide">${t('chargement')}</p>`, entre);
  const { data, error } = await sb.rpc('admin_clients').then(x => x, e => ({ error: e }));
  if (onglet !== 'clients' || idLieu() || !session) return;
  if (error) { if (!clients) { poser(`<h2 class="titre">Clients</h2><p class="erreur">${t(code(error))}</p><button type="button" class="btn btn-primary" id="b-re-clients">Réessayer</button>`, false); $('b-re-clients').onclick = () => vueClients(false); } else toast(t(code(error))); return; }
  if (clients && JSON.stringify(clients) === JSON.stringify(data)) return;
  const actif = document.activeElement && document.activeElement.id === 'q-client'; clients = data; dessiner(false);
  if (actif) { const i = $('q-client'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
}
/* ---- Alarmes : une notification sur ce téléphone à chaque nouvelle connexion ---- */
let alarmes = null;
const GENRES = { compte: 'Nouveau compte', essai: 'Essai gratuit', retour: 'Connexion' };
const octets = b => { const x = atob((b + '='.repeat((4 - b.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(x, c => c.charCodeAt(0)); };
const abonnementIci = async () => { try { const g = await navigator.serviceWorker.getRegistration(); return g && g.pushManager ? await g.pushManager.getSubscription() : null; } catch { return null; } };
async function chargerAlarmes() {
  const dessiner = a => {
    const z = $('l-alarmes'); if (!z || !alarmes) return;
    const ici = a && alarmes.appareils.find(x => x.e === a.endpoint), possible = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, iphone = /iPhone|iPad/.test(navigator.userAgent), l = alarmes.connexions;
    const quand = d => new Date(d).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const corps = !possible ? `<p>${iphone ? 'Sur iPhone, installez d\'abord l\'application sur l\'écran d\'accueil, puis ouvrez-la depuis son icône.' : 'Ce navigateur ne permet pas les alarmes. Ouvrez l\'application dans Chrome.'}</p>`
      : Notification.permission === 'denied' ? '<p>Les notifications sont bloquées. Dans Chrome, touchez l\'icône à gauche de l\'adresse, puis Autorisations, Notifications, Autoriser.</p>'
      : ici ? `<p class="al-etat"><i></i>Activées sur ce téléphone</p><label class="al-choix"><input type="checkbox" id="al-ret" ${ici.r ? 'checked' : ''}><span>M'avertir aussi quand un ancien client revient</span></label><div class="btns"><button type="button" class="btn btn-secondary" id="al-essai">Faire un essai</button><button type="button" class="btn btn-secondary" id="al-non">Arrêter</button></div>`
      : '<p>Recevez une notification à chaque nouvelle connexion, même quand l\'application est fermée.</p><button type="button" class="btn btn-primary large" id="al-oui">Activer les alarmes</button>';
    z.innerHTML = `<section class="alarme"><h3>Alarmes de connexion</h3>${corps}<p class="erreur" id="al-err" role="alert"></p><details><summary>Dernières connexions (${l.length})</summary>${l.length ? `<ul>${l.map(c => `<li><span><b>${GENRES[c.g]}</b>${c.tel ? `<small>${esc(c.tel.replace(/^241/, '0').replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4'))}</small>` : '<small>Invité, sans numéro</small>'}</span><time>${quand(c.le)}</time></li>`).join('')}</ul>` : '<p class="aide">Aucune connexion enregistrée pour le moment.</p>'}</details></section>`;
    const agir = (id, f) => { const b = $(id); if (b) b.onclick = async () => { b.disabled = true; $('al-err').textContent = ''; try { await f(); } catch (e) { if ($('al-err')) $('al-err').textContent = e.message === 'REFUS' ? 'Vous n\'avez pas autorisé les notifications.' : t(code(e)); } if (b.isConnected) b.disabled = false; }; };
    const rpc = async (n, p) => { const { data, error } = await sb.rpc(n, p); if (error) throw error; return data; };
    agir('al-oui', async () => {
      if (await Notification.requestPermission() !== 'granted') throw new Error('REFUS');
      if (!alarmes.cle) { await fetch(URL_SB + '/functions/v1/alarme', { method: 'POST' }); alarmes = await rpc('admin_alarmes'); }
      const g = await navigator.serviceWorker.ready, deja = await g.pushManager.getSubscription(); if (deja) await deja.unsubscribe();
      const n = await g.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octets(alarmes.cle) });
      await rpc('alarme_abonner', { p_abonnement: n.toJSON(), p_retours: true }); await rpc('alarme_essai'); toast('Alarmes activées. Un essai arrive.'); await chargerAlarmes();
    });
    agir('al-essai', async () => { await rpc('alarme_essai'); toast('Essai envoyé. Il arrive dans quelques secondes.'); });
    agir('al-non', async () => { await rpc('alarme_arreter', { p_endpoint: a.endpoint }); await a.unsubscribe(); toast('Alarmes arrêtées sur ce téléphone'); await chargerAlarmes(); });
    if ($('al-ret')) $('al-ret').onchange = async e => { try { await rpc('alarme_abonner', { p_abonnement: a.toJSON(), p_retours: e.target.checked }); ici.r = e.target.checked; } catch (x) { e.target.checked = !e.target.checked; $('al-err').textContent = t(code(x)); } };
  };
  const a = await abonnementIci(); dessiner(a);
  const { data, error } = await sb.rpc('admin_alarmes').then(x => x, e => ({ error: e })); if (error || !data) return;
  if (JSON.stringify(data) !== JSON.stringify(alarmes)) { alarmes = data; } if (onglet === 'clients') dessiner(await abonnementIci());
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'alarme' && cat && cat.admin) { onglet = 'clients'; if (location.hash) location.hash = ''; else afficher(); } });
/** Compte la visite. Aucun nom n'est demandé. */
async function signalerVisite() {
  if (!cat || cat.admin) return;
  try { await sb.rpc('visite'); } catch { /* hors ligne */ }
}
/* ===================== J'AI UNE IDÉE ===================== */
/* Le client part de son activité, l'application cherche les zones. L'idée reste sur le téléphone, sauf s'il choisit de l'envoyer. */
Object.assign(T, {
  idT: ["J'ai une idée d'activité", 'I have a business idea'], idS: ['Écrivez votre idée. L\'application vous montre où la lancer, à quelles conditions et avec quel budget.', 'Write your idea. The app shows you where to launch it, under what conditions and with what budget.'], idGo: ['Soumettre mon idée', 'Submit my idea'], idRep: ['Reprendre mon idée', 'Resume my idea'],
  idQ: ['Votre idée', 'Your idea'], idEx: ['Exemple : vendre du poisson fumé', 'Example: sell smoked fish'], idB: ['Votre budget en FCFA (facultatif)', 'Your budget in FCFA (optional)'], idP: ['Où voulez-vous vous installer ?', 'Where do you want to set up?'], idPt: ['Partout au Gabon', 'Anywhere in Gabon'], idBtn: ['Trouver ma zone', 'Find my area'],
  idPriv: ['Votre idée reste sur votre téléphone. Personne d\'autre ne la voit, sauf si vous choisissez de l\'envoyer.', 'Your idea stays on your phone. Nobody else sees it unless you choose to send it.'],
  idC: ['Quelle est votre activité ?', 'What is your business?'], idCp: ['Touchez celle qui correspond à votre idée.', 'Tap the one that matches your idea.'], idCn: ['Nous n\'avons pas reconnu cette activité. Choisissez la plus proche dans la liste.', 'We did not recognise this business. Choose the closest one from the list.'], idAu: ['Autre activité', 'Other business'], idAuC: ['Choisir dans la liste', 'Choose from the list'],
  idE: ['Mon activité n\'est pas dans la liste', 'My business is not in the list'], idEp: ['Envoyez votre idée au gestionnaire d\'Invest Gabon pour qu\'il étudie son ajout. Il verra votre texte, votre budget, votre province et votre numéro.', 'Send your idea to the Invest Gabon manager, who will consider adding it. They will see your text, budget, province and number.'], idEb: ['Envoyer mon idée', 'Send my idea'], idEok: ['Idée envoyée. Merci !', 'Idea sent. Thank you!'],
  idR: ['Où lancer votre activité', 'Where to launch your business'], idM: ['Meilleure zone trouvée', 'Best area found'], idMp: ['Province : {p}', 'Province: {p}'], idLibre: ['Gratuit', 'Free'], idPq: ['Le marché au Gabon', 'The market in Gabon'],
  idBas: ['Aucun « Bon endroit » confirmé ici pour cette activité. Vérifiez sur place, ou essayez « Partout au Gabon ».', 'No confirmed “Good place” here for this business. Check on site, or try “Anywhere in Gabon”.'], idZ0: ['Cette activité n\'est pas encore notée par zone. Comparez les lieux vous-même avant de choisir.', 'This business is not scored by area yet. Compare places yourself before choosing.'],
  idRes: ['Certaines activités de ce secteur sont réservées aux Gabonais.', 'Some activities in this sector are reserved for Gabonese nationals.'], idReg0: ['Aucune règle propre à cette activité dans nos relevés. Vérifiez auprès de la mairie et de l\'ANPI-Gabon.', 'No rule specific to this business in our records. Check with the town hall and ANPI-Gabon.'],
  idV: ['Ce que le forfait ajoute', 'What the pass adds'], idV1: ['Vos {n} meilleures zones, avec la concurrence et le prix des terrains', 'Your {n} best areas, with competition and land prices'], idV2: ['Par où commencer, les risques et les démarches', 'Where to start, risks and formalities'], idV3: ['Les coûts relevés au Gabon ou ailleurs, avec leur source', 'Costs found in Gabon or elsewhere, with their source'], idV3n: ['Aucun coût fiable relevé pour cette activité : un calculateur additionne vos devis', 'No reliable cost found for this business: a calculator adds up your quotes'], idV3c: ['Un calculateur qui compare vos devis à votre budget', 'A calculator that compares your quotes with your budget'], idV4: ['Le dossier PDF à garder', 'A PDF file to keep'], idZv: ['Zone {n}', 'Area {n}'],
  idZ: ['Vos {n} meilleures zones', 'Your {n} best areas'], idZ1: ['Votre meilleure zone', 'Your best area'], idNl: ['{i} % dans ce lieu', '{i}% in this place'], idNp: ['{i} %, note de toute la province', '{i}%, score for the whole province'], idPrA: ['La note est la même dans toute la province. Nous montrons les plus grandes villes.', 'The score is the same across the province. We show the largest towns.'],
  idPeu: ['Peu de commerces sont répertoriés ici : note moins fiable, vérifiez sur place.', 'Few businesses are listed here: less reliable score, check on site.'], idTe: ['Terrain', 'Land'], idO: ['Voir la fiche de {l}', 'See the {l} page'],
  idK: ['Combien prévoir', 'How much to plan for'], idKr: ['Montants relevés', 'Amounts found'], idKp: ['Demandez vos devis, puis écrivez vos chiffres. Ils restent sur votre téléphone.', 'Get your quotes, then enter your figures. They stay on your phone.'],
  k_lieu: ['Terrain, ou loyer et caution', 'Land, or rent and deposit'], k_mat: ['Matériel et travaux', 'Equipment and works'], k_stock: ['Premier stock', 'First stock'], k_dem: ['Démarches et autorisations', 'Formalities and permits'], k_res: ['Réserve pour 3 mois', 'Reserve for 3 months'],
  idTot: ['Total', 'Total'], idBu: ['Votre budget', 'Your budget'], idOk: ['Votre budget couvre ces dépenses. Il reste {m} FCFA.', 'Your budget covers these costs. {m} FCFA is left.'], idKo: ['Il manque {m} FCFA. Commencez plus petit, ou cherchez un financement.', '{m} FCFA is missing. Start smaller, or look for funding.'], idInc: ['Des lignes sont encore vides : le total peut augmenter.', 'Some lines are still empty: the total may go up.'], idSansB: ['Ajoutez votre budget en haut de la page pour le comparer au total.', 'Add your budget at the top of the page to compare it with the total.'],
  idAv: ['Ce résultat aide à réfléchir. Il ne garantit pas un revenu : parlez à dix clients possibles sur place avant de dépenser.', 'This result helps you think. It does not guarantee income: talk to ten potential customers on site before spending.'], idPdf: ['Télécharger mon dossier en PDF', 'Download my file as PDF'], idPdfT: ['Mon idée d\'activité', 'My business idea'],
  ofT: ['Votre première idée est offerte', 'Your first idea is free'], ofP: ['Voyez tout le résultat pour « {a} » ({p}) sans payer. C\'est valable une seule fois : choisissez bien votre idée.', 'See the full result for “{a}” ({p}) without paying. You can do this only once, so choose your idea carefully.'], ofB: ['Voir mon résultat gratuit', 'See my free result'], ofOk: ['Résultat offert. Vous pouvez y revenir quand vous voulez.', 'Free result. You can come back to it any time.'], ofS: ['Pour une autre idée ou les fiches des lieux : {p} FCFA pour {m}.', 'For another idea or the place pages: {p} FCFA for {m}.'], ofV: ['Ce que vous allez voir', 'What you will see'], ofC: ['Première idée offerte', 'First idea free'], ofPl: ['Débloquer les autres', 'Unlock the others'],
  paMz: ['meilleure zone', 'best area'], paMp: ['note de la province', 'province score'], paB0: ['Partager mon résultat', 'Share my result'], paOu: ['Où lancer cette activité au Gabon ?', 'Where to launch this business in Gabon?'], paEt: ['Et vous, où lancer votre idée ?', 'And you, where to launch your idea?'], paTx: ['Invest Gabon conseille la province {p} pour cette activité : {a} ({n}). Et vous, où lancer votre idée ?', 'Invest Gabon recommends {p} province for this business: {a} ({n}). And you, where to launch your idea?'],
  paT: ['Partager mon résultat', 'Share my result'], paP: ['L\'image montre l\'activité, la province et la note. Vos zones, votre budget et votre texte n\'y sont pas.', 'The image shows the business, province and score. Your areas, budget and text are not on it.'], paP2: ['L\'image montre l\'activité, la province et la note, jamais vos zones ni votre budget. Enregistrez-la pour l\'ajouter à votre message.', 'The image shows the business, province and score, never your areas or budget. Save it to add it to your message.'], paB: ['Envoyer', 'Send'], paWa: ['Envoyer sur WhatsApp', 'Send on WhatsApp'], paIm: ['Enregistrer l\'image', 'Save the image'], paGa: ['Image enregistrée.', 'Image saved.'],
  OFFRE_UTILISEE: ['Vous avez déjà utilisé votre idée offerte.', 'You have already used your free idea.'],
  pr6: ['Votre idée', 'Your idea'], pr6p: ['Écrivez votre projet : l\'application cherche la zone, les conditions et le budget. La première idée est offerte.', 'Write your project: the app looks for the area, the conditions and the budget. The first idea is free.'],
  IDEE_INVALIDE: ['Écrivez votre idée en quelques mots.', 'Write your idea in a few words.'], TROP_IDEES: ['Vous avez déjà envoyé 5 idées aujourd\'hui. Réessayez demain.', 'You have already sent 5 ideas today. Try again tomorrow.'], BUDGET_INVALIDE: ['Écrivez le budget en chiffres, par exemple 500 000.', 'Write the budget in digits, for example 500,000.'], SECTEUR_INCONNU: ['Cette activité n\'est plus disponible.', 'This business is no longer available.']
});
/* Mots qui désignent chaque activité. « = » : mot entier seulement. Sinon, début de mot. */
const MOTS = {
  btp: 'btp,construction,batiment,macon,carrel,peintre,peinture,plomb,chantier,brique,parpaing,toiture,architect,genie civil,builder,building,tiler',
  quincaillerie: 'quincaill,ciment,materiaux,outillage,vendre des outils,tole,hardware,cement',
  agriculture: 'agricul,maraich,legume,plantation,cultiver,culture de,champ,manioc,banane,tomate,piment,cacao,cafeier,palmier,salade,=igname,taro,ananas,farm,vegetable,crop',
  elevage: 'elevage,elever,poulet,poule,volaille,aviculture,oeuf,porc,cochon,mouton,chevre,cabri,=boeuf,lapin,escargot,aulacode,herisson,poultry,chicken,livestock,pig',
  agroalimentaire: 'transform,farine,jus,confiture,conserve,seche,fume,arachide,huile de palme,chips,savon,gari,baton de manioc,atanga,chocolat,miel,yaourt,glace artisanale,juice,flour,smoked,dried',
  ecotourisme: 'tourism,touris,ecotour,excursion,guide,parc de loisir,aire de jeu,piscine,plage,randonnee,loisir,gorille,safari,leisure',
  numerique: 'numerique,informatique,site web,application,logiciel,cyber,impression,imprimerie,photocop,infograph,graphis,ordinateur,developpeur,community,digital,saisie,photograph,software,website,printing',
  immobilier: 'immobil,louer des,logement,maison a louer,appartement,studio meuble,chambres a louer,residence,agence immo,lotissement,real estate,housing',
  'commerce-alimentaire': 'epicerie,superette,alimentation,boutique,supermarche,marche,fruit,boisson,vivres,congele,boucher,poissonnerie,vendre du riz,vendre de la nourriture,kiosque,depot de boisson,grocery,shop',
  transport: 'transport,mototaxi,taxi,=bus,minibus,=moto,livraison,livreur,camion,demenag,logistique,=vtc,clando,location de voiture,location de vehicule,=car,delivery,truck',
  'mobile-money': 'mobile money,airtel money,moov money,mobicash,transfert d argent,credit telephone,telephone,telephonie,accessoires,phone',
  coiffure: 'coiff,salon de beaute,beaute,tresse,barbier,barber,manucure,pedicure,onglerie,ongle,maquill,esthetique,cosmetique,parfum,meches,perruque,hair,beauty,nail',
  pressing: 'pressing,blanchiss,laverie,linge,repassage,lessive,laundry,dry clean',
  energie: 'solaire,energie,panneau,electricien,electricite,groupe electrogene,batterie,solar,electrician',
  mines: '=mine,mines,minier,miniere,sous-trait,sous trait,orpaill,=or,carriere,gravier,sable,mining,gold',
  peche: 'peche,pecheur,poisson,piscicult,crevette,crabe,tilapia,silure,=mer,fish,shrimp',
  formation: 'ecole,formation,cours,creche,garderie,maternelle,soutien scolaire,repetiteur,auto-ecole,auto ecole,centre de langue,enseign,school,training,teach,nursery',
  'station-service': 'station-service,station service,essence,carburant,gasoil,fuel,petrol',
  garage: 'garage,mecanicien,mecanique,pieces auto,pieces detachees,pneu,vulcanis,vidange,tolerie,carrosserie,reparation de voiture,reparer des voitures,mechanic,spare part,tyre',
  'lavage-auto': 'lavage auto,lavage de voiture,lavage de vehicule,laver des voitures,lavage voiture,lavage,car wash',
  boulangerie: 'boulang,=pain,=pains,patiss,gateau,viennoiserie,croissant,beignet,bakery,bread,cake,pastry',
  restauration: 'restau,cuisine,plats,=bar,snack,fast food,maquis,brochette,grillade,traiteur,cafeteria,poisson braise,braiser,pizza,burger,shawarma,chawarma,nourriture,manger,food truck,cook,catering',
  'clinique-medicale': 'clinique,cabinet medical,medecin,docteur,infirm,dentiste,laboratoire,sage-femme,soins,ambulance,clinic,doctor,nurse',
  bois: '=bois,menuis,scierie,meuble,charpente,ebenist,charbon de bois,wood,furniture,carpent',
  pharmacie: 'pharmac,medicament,parapharmac,medicine',
  hotellerie: 'hotel,motel,auberge,chambre d hote,maison d hote,guest,lodge,=hostel',
  recyclage: 'recycl,ordure,dechet,plastique,ferraille,poubelle,compost,waste,scrap',
  'eau-potable': '=eau,=eaux,forage,eau en bouteille,eau en sachet,eau potable,cubitainer,water,borehole',
  'chambre-froide': 'chambre froide,conservation,congelateur,froid,glacon,cold,=ice',
  'aliment-betail': 'aliment pour,aliment de betail,aliment betail,aliments pour,aliment volaille,aliments volaille,provende,provenderie,tourteau,animal feed'
};
/** Les activités qui ressemblent le plus au texte, la plus probable d'abord. */
function reconnaitre(texte) {
  const s = ' ' + sansAccent(texte).replace(/œ/g, 'oe').replace(/[^a-z0-9-]+/g, ' ') + ' ';
  return Object.keys(MOTS).filter(c => secteurs.some(x => x.code === c)).map(c => [c, MOTS[c].split(',').reduce((a, m) => { const e = m[0] === '=', w = e ? m.slice(1) : m; return s.includes(' ' + w + (e ? ' ' : '')) ? a + w.length + (w.includes(' ') ? 6 : 0) : a; }, 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
}
const idVide = () => ({ texte: '', budget: null, prov: '', pistes: null, s: '', retour: false, couts: {} });
let versResultat = false, monIdee = { ...idVide(), ...(lire('idee') || {}) };
const garderIdee = () => garder('idee', monIdee);
/* « 1.500.000 », « 500 000 F » ou « 2 millions » : renvoie un nombre, null si vide, NaN si illisible */
function montant(v) {
  const s = sansAccent(String(v || '')).replace(/f\s?cfa|fcfa|francs?|cfa|xaf|\bf\b/g, '').trim(); if (!s) return null;
  const m = s.match(/^(\d+(?:[.,]\d+)?)\s*(millions?|mille|m|k)$/); if (m) return Math.round(parseFloat(m[1].replace(',', '.')) * (m[2][0] === 'k' || m[2] === 'mille' ? 1e3 : 1e6));
  const n = /^\d+$|^\d{1,3}([\s.,'\u202f\u00a0]\d{3})+$/.test(s) ? +s.replace(/\D/g, '') : NaN; return n <= 1e11 ? n : NaN;
}
function vueIdee(entre) {
  ficheOuverte = null;
  const m = monIdee, liste = [...secteurs].sort((a, b) => nomSecteur(a.code).localeCompare(nomSecteur(b.code), langue ? 'en' : 'fr'));
  poser(`<button type="button" class="retour" id="b-retour">${ic('gauche')}${t('retour')}</button><h2 class="titre">${t('idT')}</h2><p class="sous">${t('idS')}</p>
  <form class="carte form" id="f-idee" novalidate><div class="field"><label for="i-texte">${t('idQ')}</label><textarea id="i-texte" rows="3" maxlength="300" placeholder="${t('idEx')}">${esc(m.texte)}</textarea></div>
  <div class="field"><label for="i-budget">${t('idB')}</label><input id="i-budget" type="text" inputmode="numeric" autocomplete="off" value="${m.budget == null ? '' : nb(m.budget)}"></div>
  <div class="field"><label for="i-prov">${t('idP')}</label><select id="i-prov"><option value="">${t('idPt')}</option>${cat.provinces.map(p => `<option ${p.nom === m.prov ? 'selected' : ''}>${esc(p.nom)}</option>`).join('')}</select></div>
  <button class="btn btn-primary large" id="b-idee">${t('idBtn')}</button><p class="erreur" id="err" role="alert"></p><p class="aide">${t('idPriv')}</p></form>
  <div id="i-choix"></div><div id="i-res" aria-live="polite"></div>`, entre);
  const aller = e => e.scrollIntoView({ behavior: ANIME ? 'smooth' : 'auto', block: 'start' });
  const lireForm = () => {
    const texte = $('i-texte').value.trim().replace(/\s+/g, ' '), b = montant($('i-budget').value);
    $('err').textContent = '';
    if (texte.length < 5 || !/[a-zà-ÿ]{3}/i.test(texte)) { $('err').textContent = t('IDEE_INVALIDE'); $('i-texte').focus(); return false; }
    if (Number.isNaN(b)) { $('err').textContent = t('BUDGET_INVALIDE'); $('i-budget').focus(); return false; }
    if (texte !== m.texte) { m.s = ''; m.couts = {}; m.pistes = reconnaitre(texte); }
    m.texte = texte; m.budget = b; m.prov = $('i-prov').value; garderIdee(); return true;
  };
  const choisir = s => { if (m.s !== s) m.couts = {}; m.s = s; garderIdee(); dessinerChoix(); chercher(true); };
  const dessinerChoix = () => {
    if (!m.pistes) { $('i-choix').innerHTML = ''; return; }
    const hors = m.s && !m.pistes.includes(m.s);
    $('i-choix').innerHTML = `<section class="i-act"><h3 class="sec">${t('idC')}</h3><p class="aide">${t(m.pistes.length ? 'idCp' : 'idCn')}</p>
    ${m.pistes.length ? `<div class="quartiers">${m.pistes.map(c => `<button type="button" class="puce${c === m.s ? ' ouvert' : ''}" aria-pressed="${c === m.s}" data-act="${c}">${esc(nomSecteur(c))}</button>`).join('')}</div>` : ''}
    <div class="field i-autre"><label for="i-act">${t('idAu')}</label><select id="i-act"><option value="">${t('idAuC')}</option>${liste.map(x => `<option value="${esc(x.code)}" ${hors && x.code === m.s ? 'selected' : ''}>${esc(nomSecteur(x.code))}</option>`).join('')}</select></div>
    ${cat.admin ? '' : `<details class="suite"><summary class="lien">${t('idE')}</summary><p class="aide">${t('idEp')}</p><button type="button" class="btn btn-secondary" id="b-envoi">${t('idEb')}</button><p class="erreur" id="err-envoi" role="alert"></p></details>`}</section>`;
    $('i-choix').querySelectorAll('[data-act]').forEach(b => { b.onclick = () => choisir(b.dataset.act); });
    $('i-act').onchange = e => { if (e.target.value) choisir(e.target.value); };
    if ($('b-envoi')) $('b-envoi').onclick = async () => {
      const b = $('b-envoi'); b.disabled = true; $('err-envoi').textContent = '';
      const { error } = await sb.rpc('proposer_idee', { p_texte: m.texte, p_province: m.prov || null, p_budget: m.budget }).then(x => x, e => ({ error: e }));
      if (!b.isConnected) return;
      if (error) { $('err-envoi').textContent = t(code(error)); b.disabled = false; } else { b.textContent = t('idEok'); toast(t('idEok')); }
    };
  };
  let tour = 0;
  const chercher = async defiler => {
    const z = $('i-res'), moi = ++tour; if (!m.s) { z.innerHTML = ''; return; }
    z.innerHTML = `<p class="vide">${t('chargement')}</p>`; if (defiler) aller(z);
    const { data, error } = await sb.rpc('trouver_zones', { p_secteur: m.s, p_province: m.prov || null, p_appareil: APPAREIL }).then(x => x, e => ({ error: e }));
    if (moi !== tour || !z.isConnected) return;
    if (error) { z.innerHTML = `<p class="erreur">${t(code(error))}</p><button type="button" class="btn btn-secondary" id="b-re">${langue ? 'Try again' : 'Réessayer'}</button>`; $('b-re').onclick = () => chercher(false); return; }
    z.innerHTML = resultatIdee(data); observer(z); if (defiler) aller(z);
    if ($('b-offre')) $('b-offre').onclick = async () => {
      const b = $('b-offre'); b.disabled = true;
      const { error: e } = await sb.rpc('offrir_idee', { p_secteur: m.s, p_province: m.prov || null }).then(x => x, q => ({ error: q }));
      if (e && b.isConnected) { toast(t(code(e))); b.disabled = false; if (!/OFFRE_UTILISEE/.test(e.message || '')) return; }
      cat.idee_offerte = false; garder('cat', cat); if (moi === tour && z.isConnected) chercher(true);
    };
    if ($('b-part')) $('b-part').onclick = () => partager(data, $('b-part'));
    if ($('b-forfait')) $('b-forfait').onclick = () => { m.retour = true; garderIdee(); location.hash = 'forfaits'; };
    if (data.complet) { calculer(); $('b-pdf-i').onclick = () => pdfIdee(data); }
  };
  const calculer = () => {
    const f = [...document.querySelectorAll('[data-cout]')], maj = () => {
      let total = 0, vides = 0, faux = false;
      f.forEach(i => { const n = montant(i.value); i.setAttribute('aria-invalid', Number.isNaN(n)); if (n == null) { vides++; delete m.couts[i.dataset.cout]; } else if (Number.isNaN(n)) faux = true; else { total += n; m.couts[i.dataset.cout] = n; } });
      garderIdee(); $('i-total').innerHTML = `<span>${t('idTot')}</span><b>${nb(total)} FCFA</b>`;
      const e = $('i-verdict'), r = m.budget == null ? null : m.budget - total; e.className = 'verdict';
      if (faux) { e.classList.add('non'); e.textContent = t('BUDGET_INVALIDE'); return; }
      if (vides === f.length) { e.textContent = ''; return; }
      if (r != null) e.classList.add(r < 0 ? 'non' : vides ? 'att' : 'oui');
      e.textContent = (r == null ? t('idSansB') : r < 0 ? t('idKo', { m: nb(-r) }) : t('idOk', { m: nb(r) })) + (vides ? ' ' + t('idInc') : '');
    };
    f.forEach(i => { i.oninput = maj; i.onblur = () => { const n = montant(i.value); if (n) i.value = nb(n); }; }); maj();
  };
  $('b-retour').onclick = () => { onglet = 'explorer'; location.hash = ''; };
  $('i-budget').onblur = () => { const n = montant($('i-budget').value); if (n) $('i-budget').value = nb(n); };
  $('f-idee').onsubmit = e => { e.preventDefault(); if (!lireForm()) return; dessinerChoix(); if (m.s) chercher(true); else { $('i-res').innerHTML = ''; aller($('i-choix')); } };
  dessinerChoix(); if (m.s) chercher(versResultat); versResultat = false;
}
const pastilleNiv = n => `<span class="legende"><span class="n${n || 0}"><i></i>${t('niv' + (n || 0))}</span></span>`;
const noteZone = (r, x) => x.i == null ? '' : r.mode === 'lieu' ? t('idNl', { i: x.i }) : t('idNp', { i: x.i });
const lignesRegle = r => (r.reserve ? [t('idRes')] : []).concat(r.regle ? r.regle[langue] : r.reserve ? [] : t('idReg0'));
const COUTS = ['lieu', 'mat', 'stock', 'dem', 'res'];
function resultatIdee(r) {
  const s = secteurs.find(x => x.code === monIdee.s) || {}, c = r.complet, h = r.tete, titre = r.n > 1 ? t('idZ', { n: r.n }) : t('idZ1');
  const carteDe = (x, i) => `<article class="carte zone"><div class="zt"><i class="rg">${i + 1}</i><div><h4>${esc(x.nom)}</h4><small>${x.commune ? esc(x.commune) + ' · ' : ''}${esc(x.province)}</small></div></div>${pastilleNiv(x.niveau)}<p>${noteZone(r, x)}</p>
    <p><b>${t('chC')}</b>${x.nb == null ? t('chCx') : x.nb ? t('chCn', { n: x.nb, r: nb(x.rayon_m / 1000) }) : t('chC0', { r: nb(x.rayon_m / 1000) })}</p>
    ${x.terrains.length ? `<p><b>${t('idTe')}</b>${x.terrains.map(q => `${esc(q.z === 'Toute la province' ? t('toutProv') : q.z)} : ${fourchette(q)} FCFA/m²<small>${nomType(q)}. ${q.d ? esc(q.d) + '. ' : ''}${t('source')} : ${esc(srcPrix(q))}, ${esc(q.q)}</small>`).join('')}</p>` : ''}
    ${x.peu ? `<div class="avis">${t('idPeu')}</div>` : ''}<button type="button" class="btn btn-secondary" data-lieu="${esc(x.id)}">${t('idO', { l: esc(x.nom) })}</button></article>`;
  const partage = h ? `<button type="button" class="btn btn-secondary large b-part" id="b-part">${t('paB0')}</button>` : '';
  const marche = s.explication ? `<div class="carte chx"><p><b>${t('idPq')}</b>${esc(s.explication)}<small>${t('source')} : ${esc(s.source)}${s.date_source && !String(s.source).includes(s.date_source) ? ', ' + esc(s.date_source) : ''}</small></p><p><b>${t('chL')}</b>${lignesRegle(r).map(esc).join('<br>')}${r.regle_source ? `<small>${t('source')} : ${esc(r.regle_source)}</small>` : ''}</p></div>` : '';
  const tete = `<h3 class="sec">${t('idR')}</h3><p class="i-nom">${esc(nomSecteur(monIdee.s))}</p>${!h ? `<div class="avis">${t('idZ0')}</div>` : `${c ? '' : `<div class="carte i-tete"><span class="gratuit">${t('idLibre')}</span><b>${t('idM')}</b><strong>${t('idMp', { p: esc(h.province) })}</strong>${pastilleNiv(h.niveau)}<p>${noteZone(r, h)}</p></div>`}${h.niveau < 3 ? `<div class="avis">${t('idBas')}</div>` : ''}`}`;
  if (!c) {
    const o = cat.reglages.offre || { prix: 150, minutes: 1440 }, li = x => `<li>${LOQUET}<span>${x}</span></li>`;
    return `${tete}${marche}<h3 class="sec">${t(r.offre_dispo ? 'ofV' : 'idV')}</h3>${r.n ? `<div class="floues" aria-hidden="true">${Array.from({ length: r.n }, (_, i) => `<div class="carte"><i class="rg">${i + 1}</i><b>${t('idZv', { n: i + 1 })}</b>${LOQUET}</div>`).join('')}</div>` : ''}
    <ul class="i-plus">${r.n ? li(t('idV1', { n: r.n })) : ''}${li(t('idV2'))}${r.a_budget ? li(t('idV3')) + li(t('idV3c')) : li(t('idV3n'))}${li(t('idV4'))}</ul>
    ${r.offre_dispo ? `<div class="carte offert"><h4>${t('ofT')}</h4><p>${t('ofP', { a: esc(nomSecteur(monIdee.s)), p: esc(monIdee.prov || t('idPt')) })}</p><button type="button" class="btn btn-primary large" id="b-offre">${t('ofB')}</button></div>` : `<button type="button" class="btn btn-achat large" id="b-forfait">${t('apB', { p: nb(o.prix), m: minutesTexte(o.minutes) })}</button>`}${partage}<p class="aide">${t('idAv')}</p>`;
  }
  const po = cat.reglages.offre || { prix: 150, minutes: 1440 }, cadeau = r.offert ? `<div class="carte offert"><h4>${t('ofOk')}</h4><p>${t('ofS', { p: nb(po.prix), m: minutesTexte(po.minutes) })}</p><button type="button" class="btn btn-secondary" id="b-forfait">${t('ofPl')}</button></div>` : '';
  return `${tete}${cadeau}${c.zones.length ? `<h3 class="sec">${titre}</h3>${r.mode === 'province' ? `<p class="aide">${t('idPrA')}</p>` : ''}${c.zones.map(carteDe).join('')}` : ''}${marche}
  <div class="carte chx"><p><b>${t('chD')}</b>${esc(c.depart[langue])}</p><p><b>${t('chR')}</b>${esc(c.risque[langue])}</p></div>
  <h3 class="sec">${t('idK')}</h3><div class="carte chx"><p><b>${t('idKr')}</b>${esc(c.budget ? c.budget[langue] : t('chBn'))}${c.budget && c.budget_source ? `<small>${t('source')} : ${esc(c.budget_source)}</small>` : ''}</p></div>
  <div class="carte form calc"><p class="aide">${t('idKp')}</p>${COUTS.map(k => `<div class="field"><label for="k-${k}">${t('k_' + k)}</label><input id="k-${k}" data-cout="${k}" type="text" inputmode="numeric" autocomplete="off" placeholder="0" value="${monIdee.couts[k] == null ? '' : nb(monIdee.couts[k])}"></div>`).join('')}
  <div class="i-total" id="i-total"></div>${monIdee.budget == null ? '' : `<div class="i-total petit"><span>${t('idBu')}</span><b>${nb(monIdee.budget)} FCFA</b></div>`}<p class="verdict" id="i-verdict" role="status"></p></div>
  <div class="carte chx"><h4>${t('chS')}</h4><p>${t('chS1')}</p><p>${t('chS2')}</p><p>${t('chS3')}</p></div>
  <button type="button" class="btn btn-primary large" id="b-pdf-i">${ic('bas')}<span>${t('idPdf')}</span></button>${partage}<p class="aide">${t('idAv')}</p>`;
}
/* ---- Partager le résultat : une image avec l'activité, la province et la note. Jamais les zones ni le texte écrit par le client. ---- */
const LIEN = 'https://invest-gabon.github.io/InvestGabon/';
const chargerImage = u => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = u; });
async function imagePartage(r) {
  const h = r.tete, L0 = 1080, H0 = 1350, cv = document.createElement('canvas'); cv.width = L0; cv.height = H0; const g = cv.getContext('2d');
  const [geo, logo] = await Promise.all([fetch('provinces.geojson').then(x => { if (!x.ok) throw new Error('RESEAU'); return x.json(); }), chargerImage('icones/icone-512.png'), ...(document.fonts ? ['700 60px', '500 40px'].map(p => document.fonts.load(p + " 'Space Grotesk'").catch(() => 0)) : [])]);
  const police = (p, c) => { g.font = `${p} ${c}px 'Space Grotesk',system-ui,sans-serif`; };
  let d = g.createLinearGradient(0, 0, 0, H0); d.addColorStop(0, '#123B2C'); d.addColorStop(1, '#071A12'); g.fillStyle = d; g.fillRect(0, 0, L0, H0);
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(70, 64, 116, 116, 26) : g.rect(70, 64, 116, 116); g.clip(); g.drawImage(logo, 70, 64, 116, 116); g.restore();
  g.textBaseline = 'alphabetic'; g.fillStyle = '#F3F1E8'; police(700, 50); g.fillText('Invest Gabon', 212, 118); g.fillStyle = '#A9C2B6'; police(500, 30); g.fillText(t('slogan'), 212, 162);
  g.fillStyle = '#A9C2B6'; police(500, 36); g.fillText(t('paOu'), 70, 262);
  // Nom de l'activité : une ou deux lignes, la taille s'adapte
  const nom = nomSecteur(monIdee.s).replace(/\s*\(.*\)$/, ''); let c = 76, lignes;
  do { c -= 4; police(700, c); lignes = ['']; for (const m of nom.split(' ')) { const e = lignes[lignes.length - 1], x = e ? e + ' ' + m : m; if (g.measureText(x).width > 940 && e) lignes.push(m); else lignes[lignes.length - 1] = x; } } while ((lignes.length > 2 || lignes.some(x => g.measureText(x).width > 940)) && c > 40);
  g.fillStyle = '#F2C33D'; lignes.forEach((x, i) => g.fillText(x, 70, 262 + (i + 1) * (c + 10)));
  // Le Gabon, avec la province conseillée en lumière
  const y0 = 262 + lignes.length * (c + 10) + 44, haut = 1060 - y0, E = haut / 6.45, px = p => [L0 / 2 + 20 + (p[0] - 11.6) * E, y0 + (2.4 - p[1]) * E];
  const tracer = f => { g.beginPath(); for (const p of f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) for (const a of p) { a.forEach((q, i) => { const [x, y] = px(q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); } };
  g.lineJoin = 'round'; for (const f of geo.features) { tracer(f); g.fillStyle = '#1F5A44'; g.fill('evenodd'); g.lineWidth = 3; g.strokeStyle = '#0A2419'; g.stroke(); }
  const f = geo.features.find(x => x.properties.nom === h.province);
  if (f) { g.save(); g.shadowColor = '#5AA9FF'; g.shadowBlur = 60; tracer(f); g.fillStyle = '#2F7DFF'; g.fill('evenodd'); g.restore(); tracer(f); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); }
  // Province et note
  g.fillStyle = '#F3F1E8'; g.beginPath(); g.roundRect ? g.roundRect(70, 1070, 940, 132, 28) : g.rect(70, 1070, 940, 132); g.fill();
  g.fillStyle = COULEURS_NIV[h.niveau || 0]; g.beginPath(); g.arc(130, 1136, 20, 0, 7); g.fill();
  g.fillStyle = '#0A2419'; police(700, 50); g.fillText(h.province, 172, 1132); g.fillStyle = '#3B5A4C'; police(500, 32); g.fillText(t('niv' + (h.niveau || 0)), 172, 1176);
  if (h.i != null) { g.textAlign = 'right'; g.fillStyle = '#1F55B0'; police(700, 66); g.fillText(pc(h.i), 970, 1134); g.fillStyle = '#3B5A4C'; police(500, 30); g.fillText(t(r.mode === 'lieu' ? 'paMz' : 'paMp'), 970, 1178); g.textAlign = 'left'; }
  g.textAlign = 'center'; g.fillStyle = '#F2C33D'; police(700, 38); g.fillText(t('paEt'), L0 / 2, 1262); g.fillStyle = '#F3F1E8'; police(500, 32); g.fillText(LIEN.replace('https://', '').replace(/\/$/, ''), L0 / 2, 1310);
  return new Promise((ok, ko) => cv.toBlob(b => b ? ok(b) : ko(new Error('image')), 'image/jpeg', .9));
}
const COULEURS_NIV = { 0: '#8A9690', 1: '#E0483E', 2: '#F39A1F', 3: '#22B567' };
async function partager(r, bouton) {
  const h = r.tete, texte = t('paTx', { a: nomSecteur(monIdee.s).replace(/\s*\(.*\)$/, ''), p: h.province, n: h.i == null ? t('niv' + (h.niveau || 0)).toLowerCase() : t(r.mode === 'lieu' ? 'paMz' : 'paMp') + ' : ' + pc(h.i) }) + '\n' + LIEN;
  bouton.disabled = true; let b = null; try { b = await imagePartage(r); } catch (e) { console.warn(e); } bouton.disabled = false;
  if (!bouton.isConnected) return;
  const fichier = b && new File([b], 'invest-gabon-resultat.jpg', { type: 'image/jpeg' }), natif = !!(fichier && navigator.canShare && navigator.canShare({ files: [fichier] })), url = b && URL.createObjectURL(b);
  const wa = () => open('https://wa.me/?text=' + encodeURIComponent(texte), '_blank', 'noopener');
  const envoyer = async () => { try { await navigator.share({ files: [fichier], text: texte }); } catch (e) { if (e && e.name !== 'AbortError') wa(); } };
  const garderImage = () => { const a = document.createElement('a'); a.href = url; a.download = fichier.name; document.body.appendChild(a); a.click(); a.remove(); toast(t('paGa')); };
  dialogue(t('paT'), `${url ? `<img class="pa-img" src="${url}" alt="${esc(texte)}" width="1080" height="1350">` : `<p>${esc(texte)}</p>`}<p>${t(natif || !url ? 'paP' : 'paP2')}</p>`, natif ? [[t('paB'), envoyer], [t('fermer')]] : [[t('paWa'), wa], ...(url ? [[t('paIm'), garderImage]] : []), [t('fermer')]]);
  if (url) $('dialogue').addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(url), 60000), { once: true });
}

async function pdfIdee(r) {
  const b = $('b-pdf-i'), s = b.querySelector('span'), c = r.complet, m = monIdee; b.disabled = true; s.textContent = t('pdfC');
  try {
    if (!window.jspdf) await charger('vendor/jspdf.umd.min.js');
    const p = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), M = 16, W = 178; let y = 38;
    const net = x => String(x ?? '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u202F\u00A0]/g, ' ').replace(/œ/g, 'oe');
    const texte = (x, o = {}) => { p.setFont('helvetica', o.gras ? 'bold' : 'normal'); p.setFontSize(o.t || 11); p.setTextColor(o.gris ? 90 : 25); const i = (o.t || 11) * .47; p.splitTextToSize(net(x), W).forEach(q => { if (y + i > 280) { p.addPage(); y = 18; } p.setFont('helvetica', o.gras ? 'bold' : 'normal'); p.text(q, M, y); y += i; }); y += o.apres ?? 1.5; };
    const titre = x => { if (y > 258) { p.addPage(); y = 14; } y += 4; texte(x, { gras: 1, t: 13.5, apres: 2 }); };
    const src = x => texte(`${t('source')} : ${x}`, { gris: 1, t: 9.5, apres: 2 });
    p.setFillColor(18, 59, 44); p.rect(0, 0, 210, 26, 'F'); logoPdf(p, M, 4.5, 17); p.setTextColor(242, 195, 61); p.setFont('helvetica', 'bold'); p.setFontSize(17); p.text('Invest Gabon', M + 22, 15.5);
    p.setTextColor(255); p.setFont('helvetica', 'normal'); p.setFontSize(10); p.text(net(new Date().toLocaleDateString(langue ? 'en-GB' : 'fr-FR')), 194, 16.5, { align: 'right' });
    texte(t('idPdfT'), { gras: 1, t: 20, apres: 1 }); texte(`${nomSecteur(m.s)} - ${m.prov || t('idPt')}`, { gris: 1, apres: 3 }); texte(m.texte); if (m.budget != null) texte(`${t('idBu')} : ${nb(m.budget)} FCFA`, { gras: 1 });
    if (c.zones.length) { titre(r.n > 1 ? t('idZ', { n: r.n }) : t('idZ1')); c.zones.forEach((x, i) => {
      if (y > 250) { p.addPage(); y = 18; }
      texte(`${i + 1}. ${x.nom}${x.commune ? ', ' + x.commune : ''} (${x.province})`, { gras: 1, t: 12, apres: .8 }); texte(`${t('niv' + (x.niveau || 0))}. ${noteZone(r, x)}`, { apres: .5 });
      texte(`${t('chC')} : ${x.nb == null ? t('chCx') : t(x.nb ? 'chCn' : 'chC0', { n: x.nb, r: nb(x.rayon_m / 1000) })}`, { apres: .5 });
      x.terrains.forEach(q => { texte(`${t('idTe')}, ${q.z === 'Toute la province' ? t('toutProv') : q.z} : ${fourchette(q)} FCFA/m² (${nomType(q)}${q.d ? '. ' + q.d : ''})`, { apres: .3 }); src(`${srcPrix(q)}, ${q.q}`); }); if (x.peu) texte(t('idPeu'), { gris: 1, t: 9.5 }); y += 2; }); } else texte(t('idZ0'));
    titre(t('chL')); lignesRegle(r).forEach(x => texte(x)); if (r.regle_source) src(r.regle_source);
    titre(t('chD')); texte(c.depart[langue]); titre(t('chR')); texte(c.risque[langue]);
    titre(t('idK')); texte(c.budget ? c.budget[langue] : t('chBn')); if (c.budget && c.budget_source) src(c.budget_source);
    const k = COUTS.filter(q => m.couts[q] != null); if (k.length) { k.forEach(q => texte(`${t('k_' + q)} : ${nb(m.couts[q])} FCFA`, { apres: .5 })); const tot = k.reduce((a, q) => a + m.couts[q], 0); texte(`${t('idTot')} : ${nb(tot)} FCFA`, { gras: 1 }); if (m.budget != null) texte(m.budget < tot ? t('idKo', { m: nb(tot - m.budget) }) : t('idOk', { m: nb(m.budget - tot) })); if (k.length < COUTS.length) texte(t('idInc'), { gris: 1, t: 9.5 }); }
    titre(t('chS')); [t('chS1'), t('chS2'), t('chS3')].forEach(x => texte(x)); y += 2; texte(t('idAv'), { gris: 1, t: 9.5 });
    const n = p.getNumberOfPages(); for (let i = 1; i <= n; i++) { p.setPage(i); p.setFont('helvetica', 'normal'); p.setFontSize(8.5); p.setTextColor(90); p.text('Invest Gabon - invest-gabon.github.io/InvestGabon', M, 290); p.text(`${i}/${n}`, 194, 290, { align: 'right' }); }
    p.save(`Invest Gabon idee ${sansAccent(nomSecteur(m.s)).replace(/[^a-z0-9]+/g, '-')}.pdf`); toast(t('pdfOk'));
  } catch (e) { console.error(e); toast(t('pdfKo')); }
  b.disabled = false; s.textContent = t('idPdf');
}
/** Administrateur : idées envoyées par les clients dont l'activité n'est pas dans la liste. */
async function chargerIdees() {
  const { data, error } = await sb.rpc('admin_idees').then(x => x, e => ({ error: e })), z = $('l-idees'); if (!z || error) return;
  z.innerHTML = data.length ? `<h3 class="sec">Idées reçues (${data.length})</h3>${data.map(x => `<article class="client"><div class="tete"><b>${esc(x.nom || 'Idée d\'un client')}</b><span class="etat">${heure(x.le)}</span></div><p>${esc(x.texte)}</p><small>${esc(x.province || 'Partout au Gabon')}${x.budget == null ? '' : ' · budget ' + nb(x.budget) + ' FCFA'} · ${esc(telLisible(x.tel))}</small><div class="btns">${/^invite/.test(x.tel) ? '' : `<a class="btn btn-secondary" target="_blank" rel="noopener" href="https://wa.me/${esc(x.tel)}">WhatsApp</a>`}<button type="button" class="btn btn-secondary" data-idee="${x.id}">Idée traitée</button></div></article>`).join('')}<h3 class="sec">Comptes</h3>` : '';
  z.querySelectorAll('[data-idee]').forEach(b => { b.onclick = async () => { b.disabled = true; const { error: e } = await sb.rpc('admin_idee_traitee', { p_id: +b.dataset.idee }).then(x => x, q => ({ error: q })); if (e) { toast(t(code(e))); b.disabled = false; } else chargerIdees(); }; });
}

/* ===================== FICHE D'UN LIEU ===================== */
async function ouvrirLieu(id) {
  const moi = ++jeton, l = lieu(id);
  if (!l) { location.hash = ''; return; }
  const tete = `<button type="button" class="retour" id="b-retour">${ic('gauche')}${t('retour')}</button>`;
  const brancher = () => { $('b-retour').onclick = () => { history.length > 1 ? history.back() : location.hash = ''; }; };
  poser(`${tete}<h2 class="titre">${esc(l.n)}</h2>${squelette(3)}`); brancher();
  let f = null, v = null, ap = null, local = false, exemple = false, par = false;
  try {
    const { data, error } = await sb.rpc('acceder_lieu', { p_lieu: id, p_appareil: APPAREIL });
    if (error) throw error;
    f = data.fiche; v = data.verrou; ap = data.apercu; exemple = !!data.exemple; par = !!data.forfait;
    if (par) { noterForfait(data.forfait); fiches[id] = f; } else if (v) { const avait = !!forfait; noterForfait(v); if (avait && !v.actif) toast(t('fFini'), 8000); }
    if (f && !exemple && !par) { cat.attente = cat.attente.filter(x => x !== id); const g = lire('fiches') || {}; g[id] = f; garder('fiches', g); if (!cat.ouverts.includes(id)) { cat.ouverts.unshift(id); garder('cat', cat); } }
  } catch (e) {
    f = (lire('fiches') || {})[id]; if (!f && forfaitIci()) { f = fiches[id]; par = !!f; } local = !!f;
    if (!f) { if (moi !== jeton) return; poser(`${tete}<h2 class="titre">${esc(l.n)}</h2>${erreurReprise(e, 'b-rep')}`, false); brancher(); $('b-rep').onclick = () => ouvrirLieu(id); return; }
  }
  if (moi !== jeton) return;
  if (v) { vueForfaits(v, tete, l, ap); brancher(); return; }
  if (exemple || par) f = { ...f, exemple, parForfait: par };
  ficheOuverte = f; vueFiche(f, tete, local); brancher();
}
const GOUTS = ['vendre', 'cuisiner', 'cultiver', 'construire', 'bricoler', 'embellir', 'accueillir', 'conduire', 'enseigner', 'ordinateur', 'soigner'];
let monChoix = { t: 0, g: [], n: '', lieu: '' };
/* Une note de province compte moins qu'une note calculée dans le lieu. */
function proposer(f, c) {
  const lie = x => x.g.filter(g => c.g.includes(g)).length;
  const note = x => (x.i == null ? 35 : x.loc ? x.i : x.i * .7) + (x.t === c.t ? 8 : 0) + 4 * lie(x) + (lie(x) ? 1000 : 0);
  const ok = f.choix.filter(x => x.t <= c.t && (!x.h || c.g.includes('soigner')) && !(x.r && f.type === 'quartier'));
  return { top: ok.filter(x => c.n === 'g' || !x.n).sort((a, b) => note(b) - note(a)).slice(0, 3).map(x => ({ ...x, autre: !lie(x) })), retires: c.n === 'g' ? [] : ok.filter(x => x.n && lie(x)) };
}
function detailsChoix(f, x) {
  const s = secteurs.find(q => q.code === x.s) || {}, r = nb(f.rayon_m / 1000);
  return [['chW', s.explication || '', s.source ? s.source + (s.date_source && !s.source.includes(s.date_source) ? ', ' + s.date_source : '') : ''], ['chC', x.nb == null ? t('chCx') : x.nb ? t('chCn', { n: x.nb, r }) : t('chC0', { r })], ['chD', x.d[langue]], ['chR', x.q[langue]],
    ...(x.l ? [['chL', x.l[langue], x.ls]] : []), ['chBu', x.b ? x.b[langue] : t('chBn'), x.b ? x.bs : '']].filter(q => q[1]);
}
const noteChoix = x => x.i == null ? t('chSans') : x.loc ? t('chLoc', { i: x.i }) : t('chProv');
function blocChoix(f) {
  if (!f.choix) return '';
  const p = (k, v, l, on) => `<button type="button" class="puce${on ? ' ouvert' : ''}" aria-pressed="${!!on}" data-k="${k}" data-v="${v}">${l}</button>`, c = monChoix;
  const q = (n, titre, aide, boutons, plus = '') => `<div class="etape" id="etape-${n}" role="group" aria-labelledby="et-${n}"><p class="chq" id="et-${n}"><span class="rang">${n}/3</span>${t(titre)}</p>${aide ? `<p class="aide">${t(aide)}</p>` : ''}<div class="quartiers">${boutons}</div>${plus}<p class="erreur oubli" role="alert"></p></div>`;
  return `<section id="choisir"><h3 class="sec">${t('chT')}</h3><p class="aide">${t('chP')}</p>
  ${q(1, 'chQ1', '', [1, 2, 3, 4].map(i => p('t', i, t('ch' + i), c.t === i)).join(''))}
  ${q(2, 'chQ2', 'chQ2a', GOUTS.map(g => p('g', g, t('g_' + g), c.g.includes(g))).join(''), `<button type="button" class="btn btn-secondary" id="b-suite">${t('chCo')}</button>`)}
  ${q(3, 'chQ3', 'chQ3a', p('n', 'g', t('chG'), c.n === 'g') + p('n', 'e', t('chE'), c.n === 'e'))}
  <button type="button" class="btn btn-primary large" id="b-choix">${t('chB')}</button><div id="r-choix" aria-live="polite"></div></section>`;
}
function brancherChoix(f) {
  const z = $('choisir'); if (!z) return;
  if (monChoix.lieu !== f.id) monChoix.lieu = '';
  const repondu = n => n === 1 ? !!monChoix.t : n === 2 ? !!monChoix.g.length : !!monChoix.n;
  const aller = e => e.scrollIntoView({ behavior: ANIME ? 'smooth' : 'auto', block: 'start' });
  const signaler = (n, oui) => { const e = $('etape-' + n); e.classList.toggle('manque', oui); e.querySelector('.oubli').textContent = oui ? t('chOub') : ''; };
  const marquer = () => [1, 2, 3].forEach(n => { $('etape-' + n).classList.toggle('faite', repondu(n)); if (repondu(n)) signaler(n, false); });
  const montrer = () => {
    const { top, retires } = proposer(f, monChoix);
    $('r-choix').innerHTML = `<h4 class="chres">${t('chRes', { l: esc(f.nom) })}</h4>${retires.length ? `<div class="avis">${t('chRet', { l: esc(retires.map(x => nomSecteur(x.s)).join(', ')) })}</div>` : ''}
    ${top.map((x, i) => `<article class="carte chx"><h4>${i + 1}. ${esc(nomSecteur(x.s))}</h4><p class="chn">${x.autre ? t('chAu') + '<br>' : ''}${noteChoix(x)}</p>${detailsChoix(f, x).map(q => `<p><b>${t(q[0])}</b>${esc(q[1])}${q[2] ? `<small>${t('source')} : ${esc(q[2])}</small>` : ''}</p>`).join('')}</article>`).join('')}
    ${top.length ? `<div class="carte chx"><h4>${t('chS')}</h4><p>${t('chS1')}</p><p>${t('chS2')}</p><p>${t('chS3')}</p></div><p class="aide">${t('chAv')}</p>` : ''}`;
  };
  /* Affiche les activités, ou montre en rouge la première question oubliée. */
  const terminer = () => {
    const oublis = [1, 2, 3].filter(n => !repondu(n)); [1, 2, 3].forEach(n => signaler(n, oublis.includes(n)));
    if (oublis.length) return aller($('etape-' + oublis[0]));
    monChoix.lieu = f.id; montrer(); aller($('r-choix'));
  };
  const suivante = n => { const q = [1, 2, 3].slice(n).find(x => !repondu(x)); q ? aller($('etape-' + q)) : terminer(); };
  z.querySelectorAll('.puce').forEach(b => b.onclick = () => {
    const { k, v } = b.dataset, affiche = !!monChoix.lieu;
    if (k === 'g') monChoix.g = monChoix.g.includes(v) ? monChoix.g.filter(x => x !== v) : [...monChoix.g, v]; else monChoix[k] = k === 't' ? +v : v;
    z.querySelectorAll(`.puce[data-k="${k}"]`).forEach(q => { const on = k === 'g' ? monChoix.g.includes(q.dataset.v) : String(monChoix[k]) === q.dataset.v; q.classList.toggle('ouvert', on); q.setAttribute('aria-pressed', on); });
    marquer();
    if (affiche && repondu(2)) return k === 'g' ? montrer() : terminer(); // réponse changée : résultat mis à jour
    if (affiche) { monChoix.lieu = ''; $('r-choix').innerHTML = ''; return; }
    if (k === 't') suivante(1); else if (k === 'n') terminer();
  });
  $('b-suite').onclick = () => { if (!repondu(2)) return signaler(2, true); suivante(2); };
  $('b-choix').onclick = terminer;
  marquer(); if (monChoix.lieu) montrer();
}
/* Adresses relevées autour du lieu (OpenStreetMap) */
const nbCat = f => { const n = {}; for (const p of f.points || []) n[p.c] = (n[p.c] || 0) + 1; return Object.keys(Cartes.CATS).filter(c => n[c]).map(c => [c, n[c]]); };
const blocPoints = f => f.points && f.points.length ? `<div class="cats" role="group">${nbCat(f).map(([c, n]) => `<button type="button" class="puce cat" data-cat="${c}" aria-pressed="true" style="--c:${Cartes.CATS[c][0]}"><i></i>${t('c_' + c)} <b>${n}</b></button>`).join('')}</div><p class="aide">${t('ptsP')}${f.points.length >= 400 ? ' ' + t('ptsMax', { n: 400 }) : ''}</p>` : '';
const dist = m => m < 1000 ? Math.round(m / 10) * 10 + ' m' : nb((m / 1000).toFixed(1)) + ' km';
const infoPoint = p => { const e = document.createElement('div'); e.className = 'bulle'; for (const [b, x] of [['b', p.n || t('ptsSans')], ['span', T['v_' + p.v] ? t('v_' + p.v) : t('c_' + p.c)], ['small', t('ptsD', { d: dist(p.d) })], ...(p.t ? [['small', t('ptsT', { j: dateFr(p.t) })]] : [])]) { const q = document.createElement(b); q.textContent = x; e.appendChild(q); } return e; };
function poserPoints(f, c) {
  if (!c || !c.points || !f.points || !f.points.length) return;
  c.points(f.points, infoPoint);
  const z = [...document.querySelectorAll('[data-cat]')];
  const filtrer = () => c.filtrer(z.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.cat));
  z.forEach(b => { b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); filtrer(); }; });
  filtrer();
}
/** La fiche se lit en 4 parties, une à la fois. */
let partie = 1, partieDe = '';
/* La fiche sous le verdict : quatre lignes à ouvrir. La carte ne se charge qu'à l'ouverture. */
let praVoulu = 0;
function parties(f) {
  const dep = document.querySelector('#vue .f-page'), avis = [...dep.querySelectorAll(':scope>.avis')].filter(e => !e.previousElementSibling || e.previousElementSibling.matches('.avis')), z = [1, 2, 3, 4].map(k => { const e = document.createElement('div'); e.className = 'partie'; e.id = 'partie-' + k; return e; });
  const ou = { [t('chT')]: 2, [t('prixT')]: 3, [t('filT')]: 1, [t('projT')]: 1, [t('sigT')]: 1, [t('contT')]: 4 }; let c = 1; const fin = $('fin-fiche');
  for (let e = avis.length ? avis.at(-1).nextElementSibling : dep.firstElementChild; e && e !== fin;) { const s = e.nextElementSibling, h = e.matches('h3.sec') ? e : e.id === 'choisir' ? e.querySelector('h3.sec') : null; if (h) c = ou[h.textContent] || c; z[c - 1].append(e); e = s; }
  if (!z[2].children.length) z[2].innerHTML = `<div class="avis">${t('prixRien')}</div>`;
  z[1].querySelectorAll('#choisir>h3.sec').forEach(e => e.remove()); [z[2], z[3]].forEach(x => { if (x.firstElementChild.matches('h3.sec')) x.firstElementChild.remove(); });
  const px = (f.terrains || []).filter(x => x.t !== 'regularisation'), bas = Math.min(...px.map(x => x.a)), haut = Math.max(...px.map(x => x.b)), sous = { 1: t('pra1p'), 2: t('pra2p'), 3: px.length ? (bas === haut ? nb(bas) : `${nb(bas)} – ${nb(haut)}`) + ' FCFA/m²' : (f.terrains || []).length ? t('pra3e') : t('pra3n'), 4: t('pra4p') };
  const n = document.createElement('div'); n.className = 'pra'; n.innerHTML = `<h3 class="pra-t">${t('praT')}</h3>`; let trace = false;
  [1, 3, 4, 2].forEach(k => {
    if (k === 2 && !f.choix) return; const s = document.createElement('section'); s.innerHTML = `<h4><button type="button" id="pra-${k}" aria-expanded="false" aria-controls="partie-${k}"><span><b>${t('pra' + k)}</b><small>${sous[k]}</small></span>${vdSvg('M9 5l7 7-7 7')}</button></h4>`; z[k - 1].hidden = true; s.append(z[k - 1]); n.append(s);
    s.querySelector('button').onclick = () => {
      const ouvre = z[k - 1].hidden; n.querySelectorAll(':scope>section').forEach(x => { const o = x === s && ouvre, d = x.querySelector('.partie'); d.hidden = !o; x.querySelector('h4 button').setAttribute('aria-expanded', o); });
      if (!ouvre) return; animer(z[k - 1], [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], 1000, 0, POSE); const y = s.getBoundingClientRect().top; if (y < 70) scrollTo({ top: scrollY + y - 80, behavior: 'auto' });
      if (k === 1) { if (!trace) { trace = true; tracer(f); } else if (carte && carte.resize) carte.resize(); }
    };
  });
  const tout = document.createElement('div'); tout.className = 'options lignes pra-l'; tout.innerHTML = ligneN('#choix/ville/' + encodeURIComponent(f.id), t('pra5')); n.append(tout);
  avis.length ? avis.at(-1).after(n) : dep.prepend(n); if (praVoulu) { const b = $('pra-' + praVoulu); praVoulu = 0; if (b) setTimeout(() => { if (!b.isConnected) return; b.click(); b.scrollIntoView({ block: 'start', behavior: ANIME ? 'smooth' : 'auto' }); }, ANIME ? 1500 : 0); }
}
/* ===================== LE VERDICT ===================== */
/* Trois feuilles sous la photo du lieu : le verdict, la comparaison, le projet. La couleur est gratuite ; la note, les raisons et la comparaison viennent de la fiche complète. */
Object.assign(T, {
  vdAct: ['Votre activité', 'Your business'], vdSur: ['note du lieu', 'place score'], vdSurP: ['note province', 'province score'],
  vd3: ['Bon endroit', 'Good place'], vd2: ['À étudier', 'Look closer'], vd1: ['Risqué ici', 'Risky here'],
  vd3p: ['Vous pouvez avancer sur ce projet.', 'You can move forward with this project.'], vd3v: ['Vous pouvez avancer, après une visite sur place.', 'You can move forward, after a visit on site.'], vd2p: ['C\'est possible, avec prudence.', 'It is possible, with care.'], vd2v: ['La province est favorable, mais cette ville reste à vérifier.', 'The province is favourable, but this town still needs checking.'], vd1p: ['Regardez plutôt une autre ville.', 'Consider another town instead.'],
  vdPeu: ['Verdict moins sûr : {n} commerces seulement sont relevés ici. Vérifiez sur place.', 'Less certain verdict: only {n} businesses are listed here. Check on site.'], vdProv: ['Cette note est celle de toute la province, pas seulement de {l}.', 'This score covers the whole province, not only {l}.'],
  vdNote: ['Ce pourcentage est la note du lieu. Ce n\'est pas une chance de réussite, ni un revenu garanti.', 'This percentage is the place\'s score. It is not a chance of success or a guaranteed income.'],
  vdHab: ['{n} habitants', '{n} inhabitants'], vdHab0: ['Habitants non publiés', 'Population not published'], vdHabP: ['La province en compte {n}.', 'The province has {n}.'], vdHabV: ['Dans toute la ville de {v}', 'In the whole town of {v}'], vdH3: ['Beaucoup de clients possibles', 'Many potential customers'], vdH2: ['Un marché de taille moyenne', 'A medium-sized market'], vdH1: ['Un petit marché, donc peu de clients', 'A small market, so fewer customers'],
  vdC0: ['Aucun concurrent relevé', 'No competitor listed'], vdC0p: ['Il peut en exister : regardez sur place.', 'Some may exist: look on site.'], vdC1: ['Peu de concurrents', 'Few competitors'], vdC2: ['Des concurrents déjà là', 'Competitors already here'], vdC3: ['Beaucoup de concurrents', 'Many competitors'], vdCx: ['Concurrents non relevés', 'Competitors not listed'], vdCxp: ['Comptez-les vous-même sur place.', 'Count them yourself on site.'],
  vdRev: ['Revenir au verdict', 'Back to the verdict'],
  vdF1: ['La note en pourcentage', 'The score as a percentage'], vdF2: ['Les raisons du verdict', 'The reasons behind it'], vdF3: ['La comparaison avec une autre ville', 'The comparison with another town'], vdFb: ['Voir la note et les raisons', 'See the score and reasons'],
  vdCmp: ['Comparer avec une autre ville', 'Compare with another town'], vdCmpQ: ['Comparer avec un autre lieu', 'Compare with another place'], vdFor: ['Avec le forfait', 'With the pass'], vdOu: ['ou', 'or'], vdAut: ['Autre lieu', 'Other place'], vdCh: ['Je compare…', 'Comparing…'],
  vdG: ['Meilleur choix : {l}', 'Better choice: {l}'], vdGr: ['Le moins risqué : {l}', 'Less risky: {l}'], vdE: ['Les deux lieux ont la même note', 'Both places have the same score'], vdVoir: ['Voir le verdict : {l}', 'See the verdict: {l}'], vdNon: ['Cette activité n\'est pas notée à {l}.', 'This business is not scored in {l}.'], vdCle: ['Pour comparer, il faut le forfait ou l\'essai en cours.', 'Comparing needs the pass or an active trial.'],
  vdL1: ['Note du lieu', 'Place score'], vdL2: ['Habitants de la ville', 'Town population'], vdL3: ['Concurrents relevés', 'Competitors listed'], vdL4: ['Kilomètres par la route', 'Kilometres by road'], vdCPr: ['Ces notes sont celles des provinces : vérifiez chaque ville sur place.', 'These scores are for the provinces: check each town on site.'], vdL0: ['Le signe ? veut dire : aucun chiffre relevé.', 'The ? sign means no figure was found.'], vdCP: ['Peu de commerces sont relevés dans au moins un des deux lieux : vérifiez sur place.', 'Few businesses are listed in at least one of these places: check on site.'],
  vdPj: ['Mon projet', 'My project'], vdEt: ['Étape {n} sur 5', 'Step {n} of 5'], vdFin: ['Terminé', 'Done'], vdFait: ['Fait', 'Done'],
  vdE3: ['Vérifier sur place', 'Check on site'], vdE3p: ['Comptez les concurrents, demandez les loyers et parlez à dix clients possibles.', 'Count competitors, ask about rents and talk to ten potential customers.'], vdE3l: ['Voir les commerces sur Google Maps', 'See businesses on Google Maps'], vdE3b: ['J\'ai vérifié', 'I have checked'],
  vdE4: ['Créer l\'entreprise', 'Register the business'], vdE4p: ['Passez par le guichet numérique de l\'ANPI-Gabon et demandez le tarif en vigueur.', 'Use ANPI-Gabon\'s online desk and ask for the current fee.'], vdE4l: ['Ouvrir le site de l\'ANPI-Gabon', 'Open the ANPI-Gabon website'], vdE4b: ['C\'est fait', 'It is done'],
  vdE5: ['Démarrer', 'Start'], vdE5p: ['Commencez petit, puis agrandissez quand les clients reviennent.', 'Start small, then grow when customers come back.'], vdE5l: ['Télécharger ma fiche en PDF', 'Download my page as PDF'], vdE5b: ['Je démarre', 'I am starting'], vdRec: ['Revenir à l\'étape d\'avant', 'Back one step']
});
let vdChoix = { s: '', de: '' }, vdAvec = '';
const VD_IC = ['M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-7 11.500-7 12 0M16 5.500a3 3 0 0 1 0 5.500M18 14c2 .700 3 2.500 3 6', 'M4 10v10h16V10M3 10l2-6h14l2 6M10 20v-6h4v6', 'M12 3l9 17H3zM12 10v4M12 17v.010'];
const vdSvg = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const vdNotees = f => (f.choix || []).filter(x => x.i != null && !(x.r && f.type === 'quartier'));
/** l : le lieu du catalogue ; f : sa fiche complète, ou null ; a : son aperçu gratuit. */
let apresForfait = '';
function poserVerdict(l, f, a, o) {
  const page = document.querySelector('#vue .page-v'), feuille = page && page.querySelector('.f-page'), notees = f ? vdNotees(f) : [], libres = !f && a && a.verdicts || {};
  const codes = (f ? notees.map(x => x.s) : Object.keys(libres)).sort((x, y) => nomSecteur(x).localeCompare(nomSecteur(y), langue ? 'en' : 'fr')); if (!page || !codes.length) return;
  const de = rech.act || filtre; if (de && de !== vdChoix.de) vdChoix = { s: de, de };
  const base = f ? [...notees].sort((x, y) => niveauVerdict(y) - niveauVerdict(x) || y.loc - x.loc || y.i - x.i)[0].s : [...codes].sort((x, y) => libres[y] - libres[x])[0];
  let s = codes.includes(vdChoix.s) ? vdChoix.s : base, ouverte = 0, occupe = 0, avec = '';
  const z = document.createElement('div'), fiche = x => notees.find(c => c.s === x), clos = `<span class="vd-clos">${LOQUET}</span>`;
  z.className = 'vd'; z.innerHTML = `<section class="vd-f vd-0 on"><h3><button type="button" aria-expanded="true" aria-controls="vd-c0"><span id="vd-mi"></span><b id="vd-mn"></b></button></h3><div class="vd-c" id="vd-c0"><div><div class="vd-ver" aria-live="polite"><div class="vd-an"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="58"/>${f ? '<circle class="v" cx="66" cy="66" r="58" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>' : ''}</svg><b>${f ? `<span class="vd-pc"><span id="vd-n" data-v="0">0</span><i>%</i></span><small id="vd-su">${t('vdSur')}</small>` : clos}</b></div><div id="vd-di"></div></div><div id="vd-ra" class="vd-ra"></div></div></div></section>${f ? `
  <section class="vd-f vd-1"><h3><button type="button" aria-expanded="false" aria-controls="vd-c1"><span>${t(l.t === 'quartier' ? 'vdCmpQ' : 'vdCmp')}</span>${vdSvg('M5 15l7-7 7 7', 'vd-ch')}</button></h3><div class="vd-c" id="vd-c1"><div><div class="vd-duo"><b>${esc(l.n)}</b><span>${t('vdOu')}</span><select id="vd-b" aria-label="${t('vdAut')}"></select></div><div id="vd-r" aria-live="polite"></div></div></div></section>` : ''}`;
  const c = document.createElement('select'); c.className = 'vd-act'; c.setAttribute('aria-label', t('vdAct')); c.innerHTML = codes.map(x => `<option value="${esc(x)}">${esc(nomSecteur(x))}</option>`).join(''); c.value = s;
  page.querySelector('.f-tete:not(.f-avant)').append(c); feuille.before(z);
  const fe = [...z.children], tetes = fe.map(x => x.querySelector('button')), corps = fe.map(x => x.querySelector('.vd-c'));
  const ouvrir = k => {
    ouverte = k; fe.forEach((x, i) => { x.classList.toggle('on', i === k); corps[i].inert = i !== k; tetes[i].setAttribute('aria-expanded', i === k); }); tetes[0].tabIndex = k ? 0 : -1;
    const y = z.getBoundingClientRect().top; if (y < 60) scrollTo({ top: scrollY + y - 120, behavior: ANIME ? 'smooth' : 'auto' });
  };
  const verdict = retard => {
    const x = fiche(s), n = x && x.i, v = f ? niveauVerdict(x) : libres[s], nbt = (f || a).nb_total, peu = nbt < 40;
    fe[0].dataset.v = v; if (f) $('vd-su').textContent = t(x.loc ? 'vdSur' : 'vdSurP'); $('vd-mi').textContent = t('vd' + v); $('vd-mn').textContent = f ? pc(n) : ''; if (f) $('vd-n').parentNode.classList.toggle('cent', n > 99);
    $('vd-di').innerHTML = `<h3>${t('vd' + v)}</h3><p>${t(v === 3 && peu ? 'vd3v' : v === 2 && n >= 65 ? 'vd2v' : `vd${v}p`)}</p>`;
    const sur = `<p class="vd-sur">${x && !x.loc ? t('vdProv', { l: esc(l.n) }) + ' ' : ''}${peu ? t('vdPeu', { n: nb(nbt) }) : t('vdNote')}</p>`;
    if (f) {
      const h = f.population, r = nb(f.rayon_m / 1000), relev = t('deja', { n: nb(x.nb), r });
      const raisons = [h ? [t('vdHab', { n: nb(h) }), f.population_de && f.population_de !== f.nom ? t('vdHabV', { v: esc(f.population_de) }) : t(h >= 1e5 ? 'vdH3' : h >= 2e4 ? 'vdH2' : 'vdH1')] : [t('vdHab0'), t('vdHabP', { n: nb(f.province_population) })],
        x.nb == null ? [t('vdCx'), t('vdCxp')] : x.nb ? [t(x.nb < 5 ? 'vdC1' : x.nb < 20 ? 'vdC2' : 'vdC3'), relev] : [t('vdC0'), t('vdC0p')], [t('chR'), esc(x.q[langue])]];
      $('vd-ra').innerHTML = raisons.map((q, i) => `<div>${vdSvg(VD_IC[i])}<p><b>${q[0]}</b><span>${q[1]}</span></p></div>`).join('') + `<a class="vd-bt" href="${lienDossier(l.id, s)}">${t('dsGo')}</a>` + sur;
    } else {
      $('vd-ra').innerHTML = `<a class="vd-bt vd-or" href="#forfaits">${t('tvB', { p: nb(o.prix), m: minutesTexte(o.minutes) })}</a><p class="vd-sur vd-net">${t('tvP')}</p><a class="vd-bt vd-bt2" href="${lienDossier(l.id, s)}">${t('dsGo')}</a>` + sur; document.querySelector('.vd-or').onclick = () => { apresForfait = l.id; };
    }
    animer($('vd-di'), [{ opacity: 0, transform: 'translateY(24px) scale(.96)' }, { opacity: 1, transform: 'none' }], 1200, retard + 150, POSE);
    [...$('vd-ra').children].forEach((e, i) => animer(e, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], 1100, retard + 400 + i * 140, POSE));
    const tour = () => { if (!z.isConnected || !f) return; z.querySelector('.v').style.strokeDashoffset = 100 - n; compter($('vd-n'), n, 1800); }; ANIME ? setTimeout(tour, retard) : tour();
  };
  /* --- Comparer --- */
  const autres = () => {
    const q = l.t === 'quartier', liste = cat.lieux.filter(x => x.id !== l.id && (x.t === 'ville' || q && x.c === l.c)), par = {};
    liste.forEach(x => { (par[x.t === 'quartier' ? (lieu(l.c) || l).n : x.p] ||= []).push(x); });
    const chef = liste.find(x => x.k && x.p === l.p && x.id !== l.c) || liste.find(x => x.k && x.p === (l.p === 'Estuaire' ? 'Ogooué-Maritime' : 'Estuaire')) || liste[0];
    avec = liste.some(x => x.id === vdAvec) ? vdAvec : q && par[(lieu(l.c) || l).n] ? par[(lieu(l.c) || l).n][0].id : chef.id;
    $('vd-b').innerHTML = Object.keys(par).sort((x, y) => (y === (lieu(l.c) || {}).n) - (x === (lieu(l.c) || {}).n) || x.localeCompare(y, 'fr')).map(p => `<optgroup label="${esc(p)}">${par[p].sort((x, y) => x.n.localeCompare(y.n, 'fr')).map(x => `<option value="${esc(x.id)}">${esc(x.n)}</option>`).join('')}</optgroup>`).join(''); $('vd-b').value = avec;
  };
  const chercher = async id => {
    const g = fiches[id] || (lire('fiches') || {})[id]; if (g) return g;
    const { data, error } = await sb.rpc('acceder_lieu', { p_lieu: id, p_appareil: APPAREIL }); if (error) throw error;
    if (!data.fiche) return null; fiches[id] = data.fiche; if (data.forfait) noterForfait(data.forfait); return data.fiche;
  };
  const comparer = async retard => {
    const r = $('vd-r'), id = avec, l2 = lieu(id), moi = r._j = (r._j || 0) + 1; if (!r.children.length) r.innerHTML = `<p class="vd-sur">${t('vdCh')}</p>`;
    let g = null, err = null; try { [g] = await Promise.all([chercher(id), new Promise(ok => setTimeout(ok, ANIME ? retard : 0))]); } catch (e) { err = e; }
    if (moi !== r._j || !r.isConnected) return;
    if (err) { r.innerHTML = erreurReprise(err, 'vd-rep'); $('vd-rep').onclick = () => comparer(0); return; }
    if (!g) { r.innerHTML = `<p class="vd-sur">${t('vdCle')}</p><a class="vd-bt" href="#forfaits">${t('fVoir')}</a>`; return; }
    const x = fiche(s), y = vdNotees(g).find(q => q.s === s), voir = `<button type="button" class="vd-bt" id="vd-aller">${t('vdVoir', { l: esc(l2.n) })}</button>`, aller = () => { $('vd-aller').onclick = () => { vdAvec = l.id; location.hash = 'lieu=' + id; }; };
    if (!y) { r.innerHTML = `<h4>${t('vdNon', { l: esc(l2.n) })}</h4>${voir}`; return aller(); }
    const km = o => { const q = parRoute(o.id) || o.c && parRoute(o.c); return q ? q.km : null; }, m = Math.max(x.i, y.i), gagne = x.i >= y.i ? l : l2;
    const lignes = [['vdL1', x.i, y.i], ['vdL2', f.population, g.population], ['vdL3', x.nb, y.nb], ['vdL4', km(l), km(l2)]].filter(q => q[1] != null || q[2] != null), vide = lignes.some(q => q[1] == null || q[2] == null);
    r.innerHTML = `<h4>${x.i === y.i ? t('vdE') : t(m < 45 ? 'vdGr' : 'vdG', { l: esc(gagne.n) })}</h4>${voir}${lignes.map(q => `<div class="vd-li"><p>${t(q[0])}</p><div>${[1, 2].map(k => `<b${q[0] === 'vdL1' ? ' class="pc"' : ''}>${q[k] == null ? '?' : ANIME ? 0 : nb(Math.round(q[k]))}</b><u><i></i></u>`).join('')}</div></div>`).join('')}<p class="vd-sur">${x.loc ? '' : t('vdCPr') + ' '}${Math.min(f.nb_total, g.nb_total) < 40 ? t('vdCP') + ' ' : ''}${vide ? t('vdL0') : ''}</p>`; aller();
    animer(r.querySelector('h4'), [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], 1100, 0, POSE); void r.offsetWidth;
    [...r.querySelectorAll('.vd-li')].forEach((e, i) => { const q = lignes[i], h = Math.max(q[1] || 0, q[2] || 0) || 1, b = e.querySelectorAll('b'), t2 = e.querySelectorAll('i'); [1, 2].forEach(k => { if (q[k] == null) return; compter(b[k - 1], Math.round(q[k]), 1500); t2[k - 1].style.width = q[k] / h * 100 + '%'; }); });
  };
  tetes.forEach((b, i) => { b.onclick = () => {
    if (performance.now() < occupe) return; occupe = performance.now() + (ANIME ? 700 : 0);
    const k = ouverte === i ? 0 : i; if (k === ouverte) return; ouvrir(k); if (k === 1) { autres(); comparer(500); } if (k === 0) tetes[0].blur();
  }; });
  c.onchange = () => { s = c.value; vdChoix = { s, de }; if (ouverte === 1) { verdict(0); comparer(0); } else { ouvrir(0); verdict(80); } };
  if (f) $('vd-b').onchange = e => { avec = vdAvec = e.target.value; comparer(0); };
  ouvrir(0);
  const deja = performance.now() - pageLe < 2600; if (deja) { fe.forEach((x, i) => animer(x, [{ transform: `translateY(${innerHeight}px)` }, { transform: 'none' }], 1450, 100 + i * 160, POSE)); animer(c, [{ opacity: 0 }, { opacity: 1 }], 900, 1000); }
  verdict(ANIME && deja ? 900 : 100);
}
function vueFiche(f, tete, local) {
  const v = f.type === 'quartier';
  poser(`${tete}${local ? `<div class="avis">${t('horsLigne')}</div>` : ''}${f.exemple ? `<div class="avis">${t('fExN')} <a class="lien" href="#forfaits">${t('fVoir')}</a></div>` : ''}<h2 class="titre">${esc(f.nom)}</h2><p class="sous">${f.chef_lieu ? t('chefLieu') : t(f.type)}${f.commune ? ' · ' + esc(f.commune) : ''} · ${esc(f.province)}</p>
  <p class="trajet"><i></i><span id="trajet">${t('trajetC')}</span></p><div id="plan"></div>${blocPoints(f)}<p class="aide">${t('relief')}</p>
  <p><a class="btn btn-secondary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${f.lat},${f.lon}">${t('naviguer')}</a></p>
  <div class="duo"><div class="kpi"><b>${f.population ? nb(f.population) : t('nonPub')}</b><span>${f.population_de ? t('popDe', { v: esc(f.population_de) }) : t('popInc')}</span><small>${esc(f.population_source || '')}${v ? (f.population_source ? '. ' : '') + t('pasQuartier') : ''}</small></div>
  <div class="kpi"><b>${nb(f.province_population)}</b><span>${t('popProv')}</span><small>RGPL 2026</small></div></div>
  ${blocChoix(f)}
  ${f.terrains && f.terrains.length ? `<h3 class="sec">${t('prixT')}</h3>${f.terrains.map(lignePrix).join('')}${f.terrains.every(x => x.t === 'regularisation') ? `<div class="avis">${t('prixNon', { l: esc(f.nom) })}</div>` : ''}<p class="aide">${t('prixAvis')}</p>` : ''}
  <h3 class="sec">${t('filT')}</h3><p class="filieres" style="margin-left:0">${esc(f.filieres)}</p>
  ${(cat.projets || []).some(p => p.p === f.province) ? `<h3 class="sec">${t('projT')}</h3>${cat.projets.filter(p => p.p === f.province).map(p => `<div class="choix">${blocProjet(p)}</div>`).join('')}` : ''}
  ${f.signaux.length ? `<h3 class="sec">${t('sigT')}</h3>${f.signaux.map(s => `<div class="secteur"><div class="tete"><b>${esc(s.zone)}</b><span class="niveau">${esc(nomSecteur(s.secteur))}</span></div><p>${esc(s.signal)}</p><small>${t('source')} : ${esc(s.source || '—')}</small>${s.prix ? `<div class="zone-price">${nb(s.prix)} FCFA/m²</div><small>${t('source')} : ${esc(s.prix_source || '—')}${s.prix_date ? ' · ' + dateFr(s.prix_date) : ''}</small>` : ''}</div>`).join('')}` : ''}
  <h3 class="sec">${t('contT')}</h3>${contacts(f)}
  <div id="fin-fiche"><button type="button" class="btn btn-secondary large" id="b-pdf">${ic('bas')}<span>${t('pdf')}</span></button><p class="aide">${t('avert')}</p></div>`);
  $('b-pdf').onclick = () => creerPdf(f); brancherChoix(f); parties(f); poserVerdict(lieu(f.id), f, null);
}
const dateFr = d => new Date(d + 'T00:00:00').toLocaleDateString(langue ? 'en-GB' : 'fr-FR');
const recherche = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
function listeContacts(f) {
  const m = f.mairies && f.mairies[0], v = f.commune || f.nom;
  return [
    { n: t('anuttc'), d: 'Carrefour Boulingui, Oloumi, Libreville', tel: '+241 74 04 11 38', mail: 'contact@anuttc.ga' },
    { n: t('cadastre'), d: t('cadastreP'), tel: '+241 11 72 21 01' },
    { n: t('ministere'), d: '3e étage, Immeuble Interministériel, Batterie IV, BP 512, Libreville', tel: '+241 74 04 08 32' },
    { n: m ? m.nom : t('mairie') + ' · ' + v, d: m ? t('mairieKm', { k: nb(m.km) }) : t('mairieNon'), tel: m && m.telephone, carte: m ? `https://www.google.com/maps/search/?api=1&query=${m.lat},${m.lon}` : recherche('Mairie de ' + v + ' Gabon'), carteT: m ? t('situer') : t('chercherMairie') }];
}
const contacts = f => listeContacts(f).map(c => `<div class="contact"><b>${esc(c.n)}</b><small>${esc(c.d)}${c.tel ? '<br>' + esc(c.tel) : ''}</small><div class="btns">${c.tel ? `<a class="btn btn-secondary" href="tel:${c.tel.replace(/\s/g, '')}">${t('appeler')}</a>` : ''}${c.mail ? `<a class="btn btn-secondary" href="mailto:${c.mail}?subject=${encodeURIComponent('Invest Gabon : ' + f.nom)}">${t('ecrire')}</a>` : ''}${c.carte ? `<a class="btn btn-secondary" target="_blank" rel="noopener" href="${esc(c.carte)}">${c.carteT}</a>` : ''}</div></div>`).join('');

/* ---- Carte satellite et itinéraire ---- */
const TUILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?blankTile=false';
function distance(a, b) { const R = 6371, r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function duree(s) { const m = Math.max(1, Math.round(s / 60)), h = Math.floor(m / 60); return h ? `${h} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; }
/* Secours pour les téléphones sans WebGL : cartes Leaflet */
async function paysSimple(boite, donner, choisir) {
  const geo = await fetch('provinces.geojson').then(r => { if (!r.ok) throw new Error('RESEAU'); return r.json(); });
  if (!boite.isConnected) return null;
  boite.innerHTML = ''; boite.classList.add('simple');
  const c = L.map(boite, { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomSnap: .25 }), cadre = [[-4.05, 8.6], [2.4, 14.6]]; c.fitBounds(cadre);
  L.tileLayer(TUILES, { maxZoom: 19, maxNativeZoom: 18, attribution: '© Esri, Maxar · © OpenStreetMap' }).addTo(c);
  let calque = null; const holo = Cartes.hologramme(() => { const v = donner().vogue; if (v) choisir('province', v.nom); });
  const dessiner = () => {
    if (calque) calque.remove(); calque = L.layerGroup().addTo(c);
    const d = donner(), z = c.getZoom(), coul = v => Cartes.COUL[v] || '#8A9690';
    L.geoJSON(geo, { style: f => ({ color: '#fff', weight: 2, fillColor: coul(d.provinces.find(p => p.nom === f.properties.nom).v), fillOpacity: 1, className: 'bat' }), onEachFeature: (f, k) => k.on('click', () => choisir('province', f.properties.nom)) }).addTo(calque);
    for (const l of d.lieux) if (l.v && (l.t === 'ville' ? z >= 7 : z >= 11)) L.circleMarker([l.la, l.lo], { radius: 9, color: '#fff', weight: 2.5, fillColor: coul(l.v), fillOpacity: 1 }).on('click', () => choisir('lieu', l.id)).addTo(calque);
    if (z < 7) for (const f of geo.features) { const v = d.provinces.find(p => p.nom === f.properties.nom).v; L.marker([f.properties.y, f.properties.x], { interactive: false, icon: L.divIcon({ className: 'nom-prov', html: `<b>${esc(f.properties.nom)}</b><small>${esc(d.textes[v])}</small>`, iconSize: [112, 40] }) }).addTo(calque); }
    const hf = d.vogue && z < 9 && geo.features.find(x => x.properties.nom === d.vogue.nom); if (hf) { holo.maj(d.vogue, hf, d.lieux); L.marker([hf.properties.y, hf.properties.x], { interactive: false, zIndexOffset: 1000, icon: L.divIcon({ className: '', html: holo.el, iconSize: [0, 0], iconAnchor: [78, 191] }) }).addTo(calque); }
    for (const p of d.projets) L.marker([p.la, p.lo], { alt: p.n, title: p.n, icon: L.divIcon({ className: 'projet', html: '<i></i>', iconSize: [32, 32] }) }).on('click', () => choisir('projet', p.n)).addTo(calque);
  };
  c.on('zoomend', dessiner);
  return { remove: () => { holo.stop(); c.remove(); }, actualiser: dessiner, aller: (lo, la, z) => c.setView([la, lo], z), pays: () => c.fitBounds(cadre) };
}
function carteSimple(f) {
  const c = L.map('plan', { scrollWheelZoom: false }).setView([f.lat, f.lon], f.type === 'ville' ? 13 : 15);
  L.tileLayer(TUILES, { maxZoom: 19, maxNativeZoom: 18, detectRetina: true, attribution: 'Images © Esri, Maxar · Données © OpenStreetMap' }).addTo(c);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, maxNativeZoom: 16 }).addTo(c);
  const m = (p, cls, n) => L.marker([p.lat, p.lon], { icon: L.divIcon({ className: '', html: `<div class="${cls}"></div>`, iconSize: [30, 30], iconAnchor: [15, 15] }), alt: n }).addTo(c);
  m(f, 'point-lieu', f.nom); if (position) m(position, 'point-moi', 'GPS');
  const g = L.layerGroup().addTo(c); let tous = [], info = null;
  return { remove: () => c.remove(), points(l, i) { tous = l; info = i; }, filtrer(ok) { g.clearLayers(); for (const p of tous) if (ok.includes(p.c)) L.circleMarker([p.la, p.lo], { radius: 8, color: '#fff', weight: 2, fillColor: Cartes.CATS[p.c][0], fillOpacity: 1 }).bindPopup(() => info(p)).addTo(g); }, ligne(pts, plein, cadrer) { const q = pts.map(p => [p[1], p[0]]); L.polyline(q, { color: '#fff', weight: 9, opacity: .9 }).addTo(c); L.polyline(q, { color: '#1F7BFF', weight: 5.5, dashArray: plein ? null : '8 10' }).addTo(c); if (cadrer) c.fitBounds(q, { padding: [44, 44], maxZoom: 16 }); } };
}
async function tracer(f) {
  const boite = $('plan'); let c = null;
  try { c = await Cartes.fiche(boite, f, position, textesCarte()); } catch { if (window.L && boite.isConnected) c = carteSimple(f); }
  if (!boite.isConnected) { if (c) c.remove(); return; }
  carte = c; poserPoints(f, c);
  if (!position) { $('trajet').textContent = t('sansPos'); return; }
  const d = distance(position, f);
  let pts = [[position.lon, position.lat], [f.lon, f.lat]], route = null, ecart = 0;
  /* Deux services d'itinéraire : le second prend le relais si le premier ne répond pas. */
  if (d < 1500) for (const base of ['https://router.project-osrm.org/route/v1/driving/', 'https://routing.openstreetmap.de/routed-car/route/v1/driving/']) try {
    const r = await fetch(`${base}${position.lon.toFixed(5)},${position.lat.toFixed(5)};${f.lon},${f.lat}?overview=${d > 60 ? 'simplified' : 'full'}&geometries=geojson`, { signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined });
    const j = await r.json(); if (j.code !== 'Ok') continue; route = j.routes[0];
    // la route doit arriver au lieu ; au départ (chantier, forêt), on accepte de rejoindre la route la plus proche
    const fin = route.geometry.coordinates.at(-1), deb = route.geometry.coordinates[0]; ecart = distance({ lat: deb[1], lon: deb[0] }, position);
    if (distance({ lat: fin[1], lon: fin[0] }, f) > 5 || ecart > 80 || ecart > d) route = null; break;
  } catch { /* service suivant */ }
  if (!boite.isConnected) return;
  if (route) pts = route.geometry.coordinates;
  const v = route ? null : parRoute(f.id) || (f.commune && parRoute((lieu(f.id) || {}).c)), km = route && nb((route.distance / 1000).toFixed(route.distance < 10000 ? 1 : 0));
  $('trajet').textContent = route ? t(ecart > 5 ? 'trajetLoin' : 'trajet', { d: km, h: duree(route.duration), k: nb(Math.round(ecart)) }) : v ? t('trajetVille', { d: nb(v.km), v: v.ville }) : d < 5 ? t('trajetIci', { d: nb(d.toFixed(1)) }) : t('volOiseau', { d: nb(Math.round(d)) });
  f.trajet = $('trajet').textContent;
  if (route && route.duration > 3600) $('trajet').insertAdjacentHTML('beforeend', `<small>${t('trajetT')}</small>`);
  if (c) c.ligne(pts, !!route, d < 60);
}

/* ---- PDF ---- */
const charger = u => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
async function imageSat(f) {
  const z = f.type === 'ville' ? 14 : 16, n = 2 ** z, X = (f.lon + 180) / 360 * n, r = f.lat * Math.PI / 180, Y = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n;
  const L0 = 1024, H = 560, cv = document.createElement('canvas'); cv.width = L0; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = '#123B2C'; g.fillRect(0, 0, L0, H);
  const ox = X * 256 - L0 / 2, oy = Y * 256 - H / 2, pr = []; let vues = 0;
  for (let x = Math.floor(ox / 256); x * 256 < ox + L0; x++) for (let y = Math.floor(oy / 256); y * 256 < oy + H; y++) pr.push(new Promise(ok => {
    const i = new Image(); i.crossOrigin = 'anonymous'; const fin = setTimeout(ok, 12000);
    i.onload = () => { g.drawImage(i, x * 256 - ox, y * 256 - oy); vues++; clearTimeout(fin); ok(); }; i.onerror = () => { clearTimeout(fin); ok(); };
    i.src = TUILES.replace('{z}', z).replace('{x}', x).replace('{y}', y);
  }));
  await Promise.all(pr); if (!vues) return null;
  try { g.putImageData(Cartes.eclaircir(g.getImageData(0, 0, L0, H)), 0, 0); } catch { /* image d'origine conservée */ }
  g.beginPath(); g.arc(L0 / 2, H / 2, 13, 0, 7); g.fillStyle = '#F2C33D'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke();
  return cv.toDataURL('image/jpeg', .85);
}
/** Logo « On grandit ensemble » dans l'en-tête des PDF. */
function logoPdf(p, x, y, t) {
  const k = t / 240; p.setFillColor(234, 241, 251); p.roundedRect(x, y, t, t, t * .22, t * .22, 'F');
  [[59, 167, 117, [15, 122, 79]], [120, 131, 81, [242, 181, 29]], [181, 95, 45, [31, 85, 176]]].forEach(([X, h, c, coul]) => { p.setFillColor(...coul); p.circle(x + X * k, y + h * k, 25 * k, 'F'); p.rect(x + (X - 25) * k, y + h * k, 50 * k, (204 - h) * k, 'F'); p.circle(x + X * k, y + c * k, 19 * k, 'F'); });
}
async function creerPdf(f) {
  const b = $('b-pdf'), s = b.querySelector('span'); b.disabled = true; s.textContent = t('pdfC');
  if (f.parForfait) try {
    const { data, error } = await sb.rpc('forfait_pdf', { p_lieu: f.id, p_appareil: APPAREIL }); if (error) throw error;
    if (forfait) { forfait.pdf = data; dessinerChrono(); }
  } catch (e) { toast(t(code(e))); b.disabled = false; s.textContent = t('pdf'); return; }
  try {
    if (!window.jspdf) await charger('vendor/jspdf.umd.min.js');
    const p = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), M = 16, W = 178; let y = 0;
    const net = x => String(x ?? '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u202F\u00A0]/g, ' ').replace(/œ/g, 'oe').replace(/[→×]/g, c => c === '→' ? 'à' : 'x');
    const place = h => { if (y + h > 280) { p.addPage(); y = 18; } };
    const texte = (x, o = {}) => { p.setFont('helvetica', o.gras ? 'bold' : 'normal'); p.setFontSize(o.t || 11); p.setTextColor(o.gris ? 90 : 25); const l = p.splitTextToSize(net(x), o.w || W), i = (o.t || 11) * .47; l.forEach(q => { place(i); p.text(q, M, y); y += i; }); y += o.apres ?? 1.5; };
    const titre = x => { place(16); y += 4; texte(x, { gras: 1, t: 13.5, apres: 2 }); };
    p.setFillColor(18, 59, 44); p.rect(0, 0, 210, 26, 'F'); logoPdf(p, M, 4.500, 17); p.setTextColor(242, 195, 61); p.setFont('helvetica', 'bold'); p.setFontSize(17); p.text('Invest Gabon', M + 22, 15.500);
    p.setTextColor(255); p.setFont('helvetica', 'normal'); p.setFontSize(10); p.text(net(new Date().toLocaleDateString(langue ? 'en-GB' : 'fr-FR')), 194, 16.500, { align: 'right' });
    y = 38; texte(f.nom, { gras: 1, t: 21, apres: 1 }); texte(`${f.chef_lieu ? t('chefLieu') : t(f.type)}${f.commune ? ' - ' + f.commune : ''} - ${f.province}`, { gris: 1, apres: 3 });
    const img = await imageSat(f); if (img) { p.addImage(img, 'JPEG', M, y, W, W * 560 / 1024); y += W * 560 / 1024 + 4.500; texte('Images © Esri, Maxar', { gris: 1, t: 8.500 }); }
    texte(`GPS : ${f.lat.toFixed(5)}, ${f.lon.toFixed(5)}`); if (f.trajet) texte(f.trajet);
    texte(`${f.population_de ? t('popDe', { v: f.population_de }) : t('popInc')} : ${f.population ? nb(f.population) + ' (' + f.population_source + ')' : t('nonPub')}`); texte(`${t('popProv')} : ${nb(f.province_population)} (RGPL 2026)`);
    if (f.terrains && f.terrains.length) { titre(t('prixT')); f.terrains.forEach(x => { texte(`${x.z} : ${fourchette(x)} FCFA/m²`, { gras: 1, apres: .3 }); texte(`${nomType(x)}. ${t('source')} : ${srcPrix(x)}, ${x.q}`, { gris: 1, t: 9.500, apres: 2 }); }); texte(t('prixAvis'), { gris: 1, t: 9.500 }); }
    titre(t('indT')); texte(t('indP'), { gris: 1, t: 9.500 }); texte(t(f.nb_total < 40 ? 'fiab' : 'fiabOk', { n: nb(f.nb_total) }), { gris: 1, t: 9.500, apres: 3 });
    f.potentiels.forEach(x => { place(7); p.setFont('helvetica', 'normal'); p.setFontSize(10.500); p.setTextColor(25); p.text(net(nomSecteur(x.s)), M, y); p.setFillColor(228, 233, 229); p.rect(92, y - 2.800, 60, 3, 'F'); p.setFillColor(200, 150, 25); p.rect(92, y - 2.800, 60 * x.i / 100, 3, 'F'); p.text(net(pc(x.i)), 156, y); p.setTextColor(90); p.text(`(${x.nb})`, 174, y); y += 6.200; });
    const abs = f.potentiels.filter(x => !x.nb); if (abs.length) { titre(t(f.nb_total < 40 ? 'manqTp' : 'manqT')); texte(f.nb_total < 40 ? t('deja0') + ' ' + t('provP') : t('manqP', { r: nb(f.rayon_m / 1000) }), { gris: 1, t: 9.500 }); texte(abs.map(x => nomSecteur(x.s)).join(', ')); }
    titre(t('filT')); texte(f.filieres);
    if (f.signaux.length) { titre(t('sigT')); f.signaux.forEach(q => { texte(`${q.zone} - ${nomSecteur(q.secteur)}`, { gras: 1, apres: .5 }); texte(q.signal, { apres: .5 }); texte(`${t('source')} : ${q.source || '-'}${q.prix ? ` - ${nb(q.prix)} FCFA/m² (${q.prix_source || '-'}${q.prix_date ? ', ' + dateFr(q.prix_date) : ''})` : ''}`, { gris: 1, t: 9.500, apres: 3 }); }); }
    if (f.choix && monChoix.lieu === f.id) { const { top } = proposer(f, monChoix); if (top.length) { titre(t('chT')); top.forEach((x, i) => { place(24); texte(`${i + 1}. ${nomSecteur(x.s)} (${noteChoix(x)})`, { gras: 1, t: 12, apres: 1 }); detailsChoix(f, x).forEach(q => { texte(`${t(q[0])} : ${q[1]}`, { apres: .5 }); if (q[2]) texte(`${t('source')} : ${q[2]}`, { gris: 1, t: 9.500, apres: 1 }); }); y += 3; }); texte(t('chS'), { gras: 1 }); ['chS1', 'chS2', 'chS3'].forEach(k => texte(t(k))); texte(t('chAv'), { gris: 1, t: 9.500 }); } }
    titre(t('contT')); listeContacts(f).forEach(c => { texte(c.n, { gras: 1, apres: .3 }); texte([c.d, c.tel, c.mail].filter(Boolean).join(' - '), { apres: 2.500 }); });
    y += 2; texte(t('avert'), { gris: 1, t: 9.500 });
    p.save(`Invest Gabon ${sansAccent(f.nom).replace(/[^a-z0-9]+/g, '-')}.pdf`); toast(t('pdfOk'));
  } catch (e) { console.error(e); toast(t('pdfKo')); }
  b.disabled = false; s.textContent = t('pdf');
}

/* ===================== MON DOSSIER ===================== */
/* #dossier=<lieu>|<activité> : le budget et le gain sont gratuits et restent sur le téléphone ; le PDF se paie à part. */
Object.assign(T, {
  dsT: ['Mon dossier', 'My project file'], dsS: ['{s}, {l}', '{s}, {l}'], dsGo: ['Combien je peux gagner ?', 'How much can I earn?'], dsPrep: ['Préparer mon dossier', 'Prepare my file'], dsMes: ['Mes dossiers', 'My project files'], dsLieux: ['Lieux consultés', 'Places viewed'], dsPaye: ['PDF débloqué', 'PDF unlocked'], dsCours: ['En préparation', 'In progress'],
  dsPriv: ['Vos chiffres restent sur ce téléphone jusqu\'à votre déconnexion.', 'Your figures stay on this phone until you log out.'], dsFiche: ['Revoir le lieu', 'See the place again'],
  ds1: ['1. Mon budget', '1. My budget'], ds2: ['2. Combien je peux gagner', '2. How much I can earn'], ds3: ['3. Mon dossier', '3. My file'], ds1p: ['Combien vous faut-il pour ouvrir ? Écrivez les montants de vos devis.', 'How much do you need to open? Enter the amounts from your quotes.'], ds2p: ['Répondez avec vos vrais prix. Laissez vide ce que vous ne payez pas.', 'Use your real prices. Leave empty anything you do not pay.'],
  dsB1: ['Local', 'Premises'], dsB1p: ['Terrain, ou caution et loyers', 'Land, or deposit and rent'], dsB2: ['Matériel', 'Equipment'], dsB2p: ['Et travaux', 'And works'], dsB3: ['Premier stock', 'First stock'], dsB4: ['Papiers', 'Paperwork'], dsB4p: ['Création et autorisations', 'Registration and permits'], dsB5: ['Réserve', 'Reserve'], dsB5p: ['Pour les 3 premiers mois', 'For the first 3 months'],
  dsTot: ['Il me faut', 'I need'], dsAp: ['L\'argent que j\'ai déjà', 'Money I already have'], dsAi: ['J\'ai déjà', 'I have'], dsMan: ['À trouver', 'To find'],
  dsPr: ['Prix moyen d\'{u}', 'Average price of {u}'], dsCo: ['Ce qu\'{u} me coûte', 'What {u} costs me'], dsCop: ['Achats et matières', 'Purchases and materials'], dsJo: ['Jours ouverts par mois', 'Days open per month'], dsC1: ['Loyer par mois', 'Rent per month'], dsC2: ['Salaires par mois', 'Wages per month'], dsC3: ['Eau, courant, transport', 'Water, power, transport'], dsMois: ['Par mois', 'Per month'], dsC4: ['Prêt à rendre', 'Loan to repay'], dsC4p: ['Par mois, à demander à la banque', 'Per month, ask the bank'],
  dsCalc: ['Calculer', 'Calculate'], dsOub: ['Écrivez au moins le prix et le nombre de jours ouverts.', 'Enter at least the price and the number of days open.'], dsSeuil: ['{u} par jour pour ne pas perdre d\'argent', '{u} per day to avoid losing money'], dsImp: ['Chaque vente vous coûte plus qu\'elle ne rapporte. Changez le prix.', 'Each sale costs you more than it brings in. Change the price.'],
  dsL1: ['Chaque rond est {u}. Les {a} blancs paient vos dépenses. Les {b} jaunes sont pour vous.', 'Each dot is {u}. The {a} white ones pay your expenses. The {b} yellow ones are yours.'], dsLk: ['Un rond vaut {k} {u}. Les blancs paient vos dépenses, les jaunes sont pour vous.', 'One dot is {k} {u}. White dots pay your expenses, yellow ones are yours.'], dsLe: ['Vos ventes paient juste vos dépenses. Glissez le bouton pour voir plus.', 'Your sales just cover your expenses. Slide the button to see more.'], dsLm: ['Il manque {n} {u} par jour pour payer vos dépenses.', 'You are {n} {u} per day short of covering your expenses.'],
  dsVe: ['Je pense vendre par jour', 'I expect to sell per day'], dsGa: ['à vous chaque mois.', 'yours every month.'], dsRet: ['Votre argent de départ revient en {n} mois environ.', 'Your starting money comes back in about {n} months.'], dsPe: ['perdus chaque mois. Vendez plus, ou baissez vos dépenses.', 'lost every month. Sell more, or cut your expenses.'], dsCh: ['Changer mes prix et mes dépenses', 'Change my prices and expenses'], dsAv: ['C\'est un calcul, pas une promesse. Il est fait avant les impôts, et votre propre salaire n\'est pas compté.', 'This is a calculation, not a promise. It is before taxes, and your own salary is not included.'], dsRev: ['À revoir', 'To review'], dsVoir: ['Voir mon dossier', 'See my file'], dsPg: ['PDF', 'PDF'],
  dsAuto: ['Il se remplit tout seul avec vos réponses.', 'It fills itself in with your answers.'], dsM1: ['Mon projet en quelques mots (facultatif)', 'My project in a few words (optional)'], dsM2: ['Comment j\'évite les risques (facultatif)', 'How I avoid the risks (optional)'], dsPrix: ['Obtenir mon PDF, {p} FCFA', 'Get my PDF, {p} FCFA'], dsPrixP: ['Un paiement pour ce projet. Ensuite, vous pouvez corriger vos chiffres et le télécharger encore.', 'One payment for this project. After that you can correct your figures and download it again.'],
  dsTel: ['Télécharger mon PDF', 'Download my PDF'], dsTelP: ['Votre PDF est débloqué. Corrigez vos chiffres quand vous voulez, puis téléchargez-le encore.', 'Your PDF is unlocked. Correct your figures whenever you like, then download it again.'], dsAtt: ['Vérification de votre paiement… Le PDF se débloque dès sa confirmation. Vous pouvez quitter cette page et revenir plus tard.', 'Checking your payment… The PDF unlocks once it is confirmed. You can leave this page and come back later.'], dsAnnP: ['Si vous avez déjà envoyé l\'argent, recommencez avec le numéro qui a payé.', 'If you have already sent the money, start again with the number that paid.'], dsCpt: ['Pour acheter le PDF, créez votre compte avec votre numéro. Vos chiffres restent enregistrés.', 'To buy the PDF, create your account with your number. Your figures stay saved.'], dsVide: ['Remplissez d\'abord votre budget et vos prix. Un dossier vide ne vous servirait pas.', 'Fill in your budget and prices first. An empty file would not help you.'],
  dsMerci: ['Vos {p} FCFA ont bien été reçus. Votre dossier est débloqué, et la facture {f} se télécharge.', 'Your {p} FCFA have been received. Your file is unlocked, and invoice {f} is downloading.'], dsFact: ['Dossier de projet en PDF : {s}, {l}', 'Project file in PDF: {s}, {l}'],
  dsReste: ['Il reste à faire', 'Still to do'], dsR1: ['Écrire votre nom et votre téléphone à la main', 'Write your name and phone number by hand'], dsR2: ['Joindre vos devis', 'Attach your quotes'], dsR3: ['Demander à la banque sa liste de papiers', 'Ask the bank for its list of documents'],
  dpH: ['Dossier de projet, {d}', 'Project file, {d}'], dpT: ['{s} à {l}', '{s} in {l}'], dpMots: ['Mon projet en quelques mots', 'My project in a few words'], dpC1: ['Nom', 'Name'], dpC2: ['Téléphone', 'Phone'], dpC3: ['Nationalité', 'Nationality'], dpC4: ['Adresse', 'Address'], dpM: ['Le lieu et le marché', 'The place and the market'], dpNote: ['La note tient compte des habitants, des concurrents et du secteur.', 'The score reflects population, competitors and sector.'], dpClos: ['La note, les habitants et les concurrents se remplissent avec le PDF.', 'The score, population and competitors are filled in with the PDF.'],
  dpHab: ['habitants à {v}', 'inhabitants in {v}'], dpHabP: ['habitants dans la province', 'inhabitants in the province'], dpCon: ['concurrents relevés à moins de {r}\u00a0km', 'competitors listed within {r}\u00a0km'], dpCon1: ['concurrent relevé à moins de {r}\u00a0km', 'competitor listed within {r}\u00a0km'], dpNr: ['Non relevé', 'Not listed'], dpNp: ['Non publié', 'Not published'], dpF: ['Point faible connu : seulement {n} commerces sont relevés ici. Le nombre de concurrents reste à vérifier sur place.', 'Known weak point: only {n} businesses are listed here. The number of competitors must still be checked on site.'],
  dp3: ['Le projet en trois chiffres', 'The project in three figures'], dp31: ['pour ouvrir', 'to open'], dp32: ['à financer', 'to finance'], dp33: ['pour ne pas perdre d\'argent', 'to avoid losing money'], dpJ: ['{n} {u} par jour', '{n} {u} per day'], dpR: ['Les risques à surveiller', 'Risks to watch'], dpRm: ['Mes réponses', 'My answers'], dpS: ['Sources : note et commerces relevés, Invest Gabon et OpenStreetMap. Habitants, {p}. Province, RGPL 2026.', 'Sources: score and listed businesses, Invest Gabon and OpenStreetMap. Population, {p}. Province, RGPL 2026.'],
  dpA: ['L\'argent du projet', 'The project money'], dpA1: ['Ce qu\'il faut pour ouvrir', 'What is needed to open'], dpA2: ['D\'où vient l\'argent', 'Where the money comes from'], dpA3: ['Mon argent', 'My money'], dpA4: ['Prêt ou aide demandé', 'Loan or aid requested'], dpA5: ['J\'apporte {n}\u00a0% du budget.', 'I bring {n}% of the budget.'], dpMo: ['Un mois de travail, dans trois cas', 'One month of work, in three cases'], dpJo: ['{n} jours ouverts', '{n} days open'], dpM1: ['Mois difficile', 'Hard month'], dpM2: ['Mois prévu', 'Expected month'], dpM3: ['Bon mois', 'Good month'], dpV: ['Ventes par jour', 'Sales per day'], dpV1: ['Argent des ventes', 'Money from sales'], dpV2: ['Coût des ventes', 'Cost of sales'], dpV3: ['Dépenses du mois', 'Monthly expenses'], dpIl: ['Il reste', 'What is left'],
  dpDe: ['Les dépenses du mois', 'Monthly expenses'], dpUn0: ['Une vente', 'One sale'], dpUn: ['Une vente : {u}', 'One sale: {u}'], dpU1: ['Prix de vente', 'Selling price'], dpU2: ['Ce que cela coûte', 'What it costs'], dpJn: ['À joindre, selon la banque', 'To attach, depending on the bank'], dpJ1: ['Copie de la pièce d\'identité', 'Copy of your ID'], dpJ2: ['Devis du matériel', 'Equipment quotes'], dpJ3: ['Accord du propriétaire du local', 'Agreement from the premises owner'], dpJ4: ['Papiers de l\'entreprise', 'Company papers'], dpPied: ['Montants écrits par le porteur du projet, à justifier par des devis. Calcul avant impôts, sans le salaire du porteur du projet. Ce dossier ne garantit ni un revenu ni un prêt.', 'Amounts entered by the project owner, to be backed by quotes. Calculated before taxes, without the owner\'s salary. This file guarantees neither income nor a loan.'], dpPage: ['Page\u00a0{a}\u00a0sur\u00a0{b}', 'Page\u00a0{a}\u00a0of\u00a0{b}'], dpAp: ['Aperçu', 'Preview'],
  SECTEUR_INCONNU: ['Cette activité n\'est pas disponible.', 'This business is not available.']
});
/* Ce qui se vend, selon l'activité : singulier, pluriel, avec son article. */
const DS_U = { restauration: ['un plat', 'plats', 'a meal', 'meals'], boulangerie: ['un pain', 'pains', 'a loaf', 'loaves'], coiffure: ['un client', 'clients', 'a customer', 'customers'], hotellerie: ['une nuit', 'nuits', 'a night', 'nights'], 'clinique-medicale': ['une consultation', 'consultations', 'a consultation', 'consultations'], garage: ['une réparation', 'réparations', 'a repair', 'repairs'], 'lavage-auto': ['un lavage', 'lavages', 'a wash', 'washes'], transport: ['un trajet', 'trajets', 'a trip', 'trips'], pressing: ['un article', 'articles', 'an item', 'items'] };
const dsUn = s => (DS_U[s] || ['une vente', 'ventes', 'a sale', 'sales'])[langue * 2], dsPl = s => (DS_U[s] || ['une vente', 'ventes', 'a sale', 'sales'])[langue * 2 + 1];
const dsQ = (n, s) => n === 1 ? dsUn(s).split(' ').slice(1).join(' ') : dsPl(s);
const DS_B = [['lieu', 'dsB1', 'dsB1p'], ['mat', 'dsB2', 'dsB2p'], ['stock', 'dsB3', ''], ['dem', 'dsB4', 'dsB4p'], ['res', 'dsB5', 'dsB5p']], DS_C = [['c1', 'dsC1', ''], ['c2', 'dsC2', ''], ['c3', 'dsC3', 'dsMois'], ['c4', 'dsC4', 'dsC4p']];
const idDossier = () => { const m = location.hash.match(/^#dossier=(.+)$/); return m ? decodeURIComponent(m[1]).split('|') : null; };
const lienDossier = (id, s) => '#dossier=' + encodeURIComponent(id + '|' + s);
const fcfa = n => (n < 0 ? '\u2212\u00a0' : '') + nb(Math.abs(Math.round(n))).replace(/\u202f/g, '\u00a0') + '\u00a0FCFA';
function calcDossier(v) {
  const n = k => +v[k] || 0, c = { tot: DS_B.reduce((x, [k]) => x + n(k), 0), jo: Math.min(31, n('jo')), pr: n('pr'), co: n('co'), fix: DS_C.reduce((x, [k]) => x + n(k), 0), n: n('n') };
  c.ap = Math.min(n('ap'), c.tot); c.man = c.tot - c.ap; c.mar = c.pr - c.co; c.pret = c.pr > 0 && c.jo > 0;
  c.g = q => q * c.jo * c.mar - c.fix; c.seuil = c.pret && c.mar > 0 ? Math.max(0, Math.ceil(c.fix / c.mar / c.jo - 1e-9)) || 0 : null; c.gain = c.g(c.n); return c;
}
/* Le dossier est dessiné une seule fois, en millimètres : les mêmes traits servent à l'aperçu et au PDF. */
const DS_F = { g: ['700', '"Space Grotesk"'], b: ['600', '"IBM Plex Sans"'], p: ['400', '"IBM Plex Sans"'] };
const mesureur = () => { const c = document.createElement('canvas').getContext('2d'); return (x, f, s) => { c.font = `${DS_F[f][0]} 100px ${DS_F[f][1]},sans-serif`; return c.measureText(x).width / 100 * s * .35278; }; };
function pagesDossier(l, s, v, d) {
  const M = 16, W = 178, D = 194, E = '#10291F', G = '#45594F', F = '#C9D6E0', large = mesureur(), pages = [], c = calcDossier(v), x = d && d.x, net = q => String(q ?? '').replace(/\u202f/g, '\u00a0').replace(/'/g, '\u2019').replace(/[^\n\u0020-\u024f\u2010-\u2026\u20ac\u2212]/g, ''); let p, y;
  const page = () => { p = []; pages.push(p); y = 20; }, trait = (x1, y1, x2, y2, coul = F, e = .25) => p.push(['l', x1, y1, x2, y2, coul, e]);
  const mots = (q, f, t0, w) => { const r = []; net(q).split('\n').forEach(li => { let a = ''; li.split(' ').forEach(m => { const b = a ? a + ' ' + m : m; if (a && large(b, f, t0) > w) { r.push(a); a = m; } else a = b; }); if (a) r.push(a); }); return r; };
  const ecrire = (q, X, Y, f = 'p', t0 = 10.5, coul = E, a = 'left') => p.push(['t', X, Y, net(q), f, t0, coul, a]);
  const place = h => { if (y + h > 270) { page(); y = 24; } };
  const para = (q, o = {}) => { const f = o.f || 'p', t0 = o.t || 11.5, i = t0 * .35278 * 1.42; mots(q, f, t0, o.w || W).forEach(li => { place(i); ecrire(li, o.x || M, y, f, t0, o.c || E); y += i; }); };
  const titre = q => { place(24); y += 6.5; ecrire(q, M, y, 'g', 15); y += 7.5; };
  const entete = (a, b) => { ecrire(a, M, y, 'g', 12.5); ecrire(b, D, y, 'p', 10, G, 'right'); y += 4.5; trait(M, y, D, y, '#0F5C3E', 1); y += 6; };
  const table = (li, X, w, tot) => { const y0 = y; li.forEach(([a, b], i) => { const fin = tot && i === li.length - 1; if (fin) trait(X, y - 5.5, X + w, y - 5.5, E, .5); ecrire(a, X, y, fin ? 'b' : 'p', 11); ecrire(b, X + w, y, fin ? 'b' : 'p', 11, E, 'right'); if (!fin && !(tot && i === li.length - 2)) trait(X, y + 2.6, X + w, y + 2.6); y += 8.1; }); const h = y; y = y0; return h; };
  const trois = li => { const y0 = y; let h = 0; li.forEach(([a, b], i) => { const X = M + i * (W / 3) + (i ? 4 : 0), w = W / 3 - (i ? 6 : 2); if (i) trait(M + i * W / 3, y0 - 5, M + i * W / 3, y0 + 11); let t0 = 17; while (large(net(a), 'g', t0) > w && t0 > 9) t0 -= .5; ecrire(a, X, y0 + 1, 'g', t0); const q = mots(b, 'p', 10.5, w); q.forEach((z, k) => ecrire(z, X, y0 + 7 + k * 5, 'p', 10.5, G)); h = Math.max(h, 7 + q.length * 5); }); y = y0 + h; };
  /* Page 1 : le projet et le lieu */
  page(); entete('Invest Gabon', t('dpH', { d: new Date().toLocaleDateString(langue ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }));
  y += 8; mots(t('dpT', { s: nomSecteur(s), l: l.n }), 'g', 27, W).slice(0, 3).forEach(q => { ecrire(q, M, y, 'g', 27); y += 11; }); y -= 3;
  ecrire((l.c && lieu(l.c) ? lieu(l.c).n + ', ' : '') + l.p, M, y, 'p', 13, G); y += 11;
  [['dpC1', 'dpC2'], ['dpC3', 'dpC4']].forEach(q => { q.forEach((k, i) => { const X = M + i * 92; ecrire(t(k), X, y, 'p', 10.5, G); trait(X, y + 2.4, X + 86, y + 2.4, '#8FA39A', .3); }); y += 10.5; });
  titre(t('dpMots')); if (v.m1) para(v.m1); else for (let i = 0; i < 2; i++) { trait(M, y + 1, D, y + 1, '#8FA39A', .3); y += 8; }
  titre(t('dpM')); y -= 1;
  if (!x) { p.push(['r', M, y - 3, W, 22, '#45594F']); mots(t('dpClos'), 'p', 12, W - 20).forEach((q, i) => ecrire(q, M + 10, y + 7 + i * 6, 'p', 12, '#FFFFFF')); y += 24; }
  else {
    const vn = x.i == null ? 0 : niveauVerdict(x), coul = ['#45594F', '#8B1F1A', '#7A4A00', '#0F5C3E'][vn]; p.push(['r', M, y - 3, W, 26, coul]);
    ecrire(x.i == null ? '?' : x.i, M + 7, y + 11.5, 'g', 44, '#FFFFFF'); if (x.i != null) ecrire('%', M + 9 + large(String(x.i), 'g', 44), y + 11.5, 'g', 24, '#FFFFFF'); ecrire(t(x.loc ? 'vdSur' : 'vdSurP'), M + 7, y + 18.5, 'p', 12, '#FFFFFF');
    ecrire(vn ? t('vd' + vn) : t('chSans'), M + 62, y + 5.5, 'g', 18, '#FFFFFF'); mots((vn ? t(vn === 3 && d.nb_total < 40 ? 'vd3v' : vn === 2 && x.i >= 65 ? 'vd2v' : `vd${vn}p`) + ' ' : '') + (x.loc ? t('dpNote') : t('vdProv', { l: l.n })), 'p', 10.5, W - 68).slice(0, 3).forEach((q, i) => ecrire(q, M + 62, y + 11.5 + i * 4.8, 'p', 10.5, '#FFFFFF')); y += 32;
    trois([[d.population ? nb(d.population) : t('dpNp'), t('dpHab', { v: d.population_de || l.n })], [x.nb == null ? t('dpNr') : nb(x.nb), t(x.nb === 1 ? 'dpCon1' : 'dpCon', { r: nb(d.rayon_m / 1000) })], [nb(d.province_population), t('dpHabP')]]); y += 4;
    if (d.nb_total < 40) para(t('dpF', { n: nb(d.nb_total) }), { t: 11 });
  }
  titre(t('dp3')); y += 1; trois([[fcfa(c.tot), t('dp31')], [fcfa(c.man), t('dp32')], [c.seuil == null ? '?' : t('dpJ', { n: nb(c.seuil), u: dsQ(c.seuil, s) }), t('dp33')]]);
  titre(t('dpR')); if (x) { para(x.q[langue]); if (x.l) para(`${t('chL')} : ${x.l[langue]}`, { t: 11, c: G }); y += 2; }
  place(16); ecrire(t('dpRm'), M, y, 'b', 11.5); y += 6.5; if (v.m2) para(v.m2); else for (let i = 0; i < 2; i++) { place(8); trait(M, y + 1, D, y + 1, '#8FA39A', .3); y += 8; }
  const n1 = pages.length;
  /* L'argent */
  page(); entete(mots(t('dpT', { s: nomSecteur(s), l: l.n }), 'g', 12.5, 128)[0], t('dpA'));
  const Y = y + 5, X2 = M + 96, w2 = 82; y = Y; ecrire(t('dpA1'), M, y, 'g', 15); ecrire(t('dpA2'), X2, y, 'g', 15); y += 9;
  const b1 = table([...DS_B.map(([k, a]) => [t(a), fcfa(+v[k] || 0)]), [t('idTot'), fcfa(c.tot)]], M, w2, 1), b2 = table([[t('dpA3'), fcfa(c.ap)], [t('dpA4'), fcfa(c.man)], [t('idTot'), fcfa(c.tot)]], X2, w2, 1);
  ecrire(t('dpA5', { n: c.tot ? Math.round(c.ap / c.tot * 100) : 0 }), X2, b2 + 2, 'p', 11, G); y = b1 + 8;
  const q = [Math.round(c.n * .7), c.n, Math.round(c.n * 1.2)], col = [104, 149, D], lig = (a, f, o = {}) => { if (o.tot) trait(M, y - 5.5, D, y - 5.5, E, .5); ecrire(a, M, y, o.gras || o.tot ? 'b' : 'p', 11); q.forEach((z, i) => ecrire(f(z, i), col[i], y, o.gras || o.tot ? 'b' : 'p', 11, E, 'right')); if (!o.tot && !o.der) trait(M, y + 2.6, D, y + 2.6); y += 8.1; };
  ecrire(t('dpMo'), M, y, 'g', 15); y += 9; lig(t('dpJo', { n: c.jo }), (z, i) => t('dpM' + (i + 1)), { gras: 1 }); lig(t('dpV'), z => nb(z)); lig(t('dpV1'), z => fcfa(z * c.jo * c.pr)); lig(t('dpV2'), z => fcfa(-z * c.jo * c.co)); lig(t('dpV3'), () => fcfa(-c.fix), { der: 1 }); lig(t('dpIl'), z => fcfa(c.g(z)), { tot: 1 });
  y += 8; ecrire(t('dpDe'), M, y, 'g', 15); ecrire(DS_U[s] ? t('dpUn', { u: dsUn(s) }) : t('dpUn0'), X2, y, 'g', 15); y += 9;
  const d1 = table([...DS_C.map(([k, a]) => [t(a), fcfa(+v[k] || 0)]), [t('idTot'), fcfa(c.fix)]], M, w2, 1), d2 = table([[t('dpU1'), fcfa(c.pr)], [t('dpU2'), fcfa(c.co)], [t('dpIl'), fcfa(c.mar)]], X2, w2, 1);
  y = Math.max(d1, d2) + 8; ecrire(t('dpJn'), M, y, 'g', 15); y += 8.5; ['dpJ1', 'dpJ2', 'dpJ3', 'dpJ4'].forEach((k, i) => { const X = M + (i % 2) * 96, Z = y + (i >> 1) * 8; p.push(['c', X, Z - 3.3, 3.8]); ecrire(t(k), X + 6.5, Z, 'p', 11); });
  pages.forEach((z, i) => { p = z; y = 277; trait(M, y, D, y); y += 4.2; const f = i < n1 ? (x ? t('dpS', { p: d.population_source || t('dpNp') }) : '') : t('dpPied'); mots(`${f} ${t('dpPage', { a: i + 1, b: pages.length })}`.trim(), 'p', 8.2, W).forEach(m => { ecrire(m, M, y, 'p', 8.2, G); y += 3.8; }); });
  return pages;
}
const svgDossier = pages => pages.map(p => `<svg viewBox="0 0 210 297" aria-hidden="true"><rect width="210" height="297" fill="#fff"/>${p.map(o => o[0] === 't' ? `<text x="${o[1]}" y="${o[2]}" font-family='${DS_F[o[4]][1]},sans-serif' font-weight="${DS_F[o[4]][0]}" font-size="${(o[5] * .35278).toFixed(3)}" fill="${o[6]}"${o[7] === 'right' ? ' text-anchor="end"' : ''}>${esc(o[3])}</text>` : o[0] === 'r' ? `<rect x="${o[1]}" y="${o[2]}" width="${o[3]}" height="${o[4]}" fill="${o[5]}"/>` : o[0] === 'c' ? `<rect x="${o[1]}" y="${o[2]}" width="${o[3]}" height="${o[3]}" fill="none" stroke="#10291F" stroke-width=".3"/>` : `<line x1="${o[1]}" y1="${o[2]}" x2="${o[3]}" y2="${o[4]}" stroke="${o[5]}" stroke-width="${o[6]}"/>`).join('')}</svg>`).join('');
async function pdfDossier(l, s, v, d) {
  if (!window.jspdf) await charger('vendor/jspdf.umd.min.js');
  const p = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  await Promise.all([['grotesk', 'g'], ['plex', 'p'], ['plex-gras', 'b']].map(async ([u, n]) => { const r = await fetch(`vendor/${u}.ttf`); if (!r.ok) throw new Error('RESEAU'); const o = new Uint8Array(await r.arrayBuffer()); let b = ''; for (let i = 0; i < o.length; i += 8192) b += String.fromCharCode(...o.subarray(i, i + 8192)); p.addFileToVFS(u + '.ttf', btoa(b)); p.addFont(u + '.ttf', n, 'normal'); }));
  try { await document.fonts.ready; } catch { /* mesure avec la police disponible */ }
  pagesDossier(l, s, v, d).forEach((z, i) => { if (i) p.addPage(); z.forEach(o => { if (o[0] === 't') { p.setFont(o[4], 'normal'); p.setFontSize(o[5]); p.setTextColor(...rgb(o[6])); p.text(o[3], o[1], o[2], { align: o[7] }); } else if (o[0] === 'r') { p.setFillColor(...rgb(o[5])); p.rect(o[1], o[2], o[3], o[4], 'F'); } else if (o[0] === 'c') { p.setDrawColor(16, 41, 31); p.setLineWidth(.3); p.rect(o[1], o[2], o[3], o[3]); } else { p.setDrawColor(...rgb(o[5])); p.setLineWidth(o[6]); p.line(o[1], o[2], o[3], o[4]); } }); });
  p.setProperties({ title: t('dpT', { s: nomSecteur(s), l: l.n }), creator: 'Invest Gabon' });
  p.save(`Dossier ${sansAccent(nomSecteur(s) + ' ' + l.n).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`);
}
function vueDossier(entre) {
  const moi = ++jeton, [id, s] = idDossier(), l = lieu(id); if (!l || !secteurs.some(x => x.code === s)) { location.hash = ''; return; }
  const cle = id + '|' + s, tous = () => lire('dossiers') || {}, v = tous()[cle] || {}, sauver = () => { const g = tous(); v.le = Date.now(); g[cle] = v; garder('dossiers', g); };
  if (!tous()[cle] && monIdee.s === s) { COUTS.forEach(k => { if (monIdee.couts[k]) v[k] = monIdee.couts[k]; }); if (monIdee.budget) v.ap = monIdee.budget; }
  garderProjet(cle); const locale = fiches[id] || (lire('fiches') || {})[id], u = dsUn(s), us = dsPl(s); let etat = null, donnees = v.d || (locale && (forfaitIci() || cat.admin || cat.ouverts.includes(id)) ? { ...locale, x: (locale.choix || []).find(x => x.s === s) } : null), ouverte = 1, occupe = 0, animes = 0;
  const champ = ([k, n, a], o = {}) => `<div class="ds-li"><label for="ds-${k}"><b>${t(n, o)}</b>${a ? `<small>${t(a)}</small>` : ''}</label><span class="ds-ch"><input id="ds-${k}" data-ch="${k}" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="0" value="${v[k] ? nb(v[k]) : ''}"></span></div>`;
  poser(`${boutonRetour()}<h2 class="titre">${t('dsT')}</h2><p class="sous">${esc(nomSecteur(s))}, ${esc(l.n)}</p><p class="aide">${t('dsPriv')}</p><p><a class="btn btn-secondary" href="#lieu=${encodeURIComponent(id)}">${t('dsFiche')}</a></p>`, entre);
  $('b-retour').onclick = () => { history.length > 1 ? history.back() : location.hash = ''; };
  const page = document.querySelector('#vue .page-v'), feuille = page && page.querySelector('.f-page'); if (!page) return;
  const z = document.createElement('div'), tete = (k, plus = '') => `<h3><button type="button" aria-expanded="false" aria-controls="ds-z${k}"><span>${t('ds' + k)}</span><em id="ds-r${k}">${plus}</em></button></h3>`; page.classList.add('ds-page');
  z.className = 'vd ds'; z.innerHTML = `<section class="vd-f vd-1">${tete(1)}<div class="vd-c" id="ds-z1"><div><p class="ds-p">${t('ds1p')}</p>${DS_B.map(x => champ(x)).join('')}<div class="ds-tot"><span>${t('dsTot')}</span><b id="ds-tot"></b></div><div class="ds-nu">${champ(['ap', 'dsAp', ''])}</div><div class="ds-bar" aria-hidden="true"><i></i></div><div class="ds-lg"><div>${t('dsAi')}<b id="ds-ai"></b></div><div>${t('dsMan')}<b id="ds-man"></b></div></div><button type="button" class="vd-bt ds-suite" data-va="2">${t('dsGo')}</button></div></div></section>
  <section class="vd-f ds-g">${tete(2)}<div class="vd-c" id="ds-z2"><div><div id="ds-resu" hidden><div class="ds-gr"><b id="ds-se" data-v="0">0</b><p id="ds-se2"></p></div><div class="ds-pl" id="ds-pl" aria-hidden="true"></div><p id="ds-leg" aria-live="polite"></p><div class="ds-cu"><label for="ds-n">${t('dsVe')}</label><span class="ds-ch"><input id="ds-n" data-ch="n" inputmode="numeric" autocomplete="off" maxlength="8"></span><input id="ds-cur" type="range" min="0" max="40" aria-label="${t('dsVe')}"></div><div class="ds-ga"><b id="ds-ga"></b><p id="ds-ga2"></p></div></div>
    <details id="ds-det"><summary>${t('dsCh')}</summary><p class="ds-p">${t('ds2p')}</p>${champ(['pr', 'dsPr', ''], { u })}${champ(['co', 'dsCo', 'dsCop'], { u })}${champ(['jo', 'dsJo', ''])}${DS_C.map(x => champ(x)).join('')}<p class="ds-err" id="ds-err" role="alert"></p></details><button type="button" class="vd-bt ds-suite" id="ds-ok"></button><p class="vd-sur">${t('dsAv')}</p></div></div></section>
  <section class="vd-f vd-2">${tete(3, t('dsPg'))}<div class="vd-c" id="ds-z3"><div><p class="ds-p">${t('dsAuto')}</p><div class="form">${[['m1', 'dsM1'], ['m2', 'dsM2']].map(([k, n]) => `<div class="field"><label for="ds-${k}">${t(n)}</label><textarea id="ds-${k}" data-mot="${k}" maxlength="260">${esc(v[k] || '')}</textarea></div>`).join('')}</div><div class="ds-pap" id="ds-pap"></div><div id="ds-pay"></div><h4 class="ds-h">${t('dsReste')}</h4><ul class="ds-ul">${['dsR1', 'dsR2', 'dsR3'].map(k => `<li>${t(k)}</li>`).join('')}</ul></div></div></section>`;
  feuille.before(z);
  const fe = [...z.children], tetes = fe.map(x => x.querySelector('h3 button')), corps = fe.map(x => x.querySelector('.vd-c')), pap = $('ds-pap');
  const papier = () => { if (!pap.isConnected) return; pap.innerHTML = svgDossier(pagesDossier(l, s, v, donnees)) + (etat && etat.paye ? '' : `<span class="ds-voile">${LOQUET}<b>${t('dpAp')}</b></span>`); pap.classList.toggle('clos', !(etat && etat.paye)); };
  const ronds = (c, joue) => {
    const p = $('ds-pl'), k = Math.max(1, Math.ceil(c.n / 50)), nn = Math.min(50, Math.ceil(c.n / k)), b = c.seuil == null ? nn : Math.min(nn, Math.ceil(c.seuil / k)); while (p.children.length < nn) { const i = document.createElement('i'); p.append(i); } while (p.children.length > nn) p.lastChild.remove();
    const l0 = [...p.children]; if (joue && ANIME) { l0.forEach((e, i) => { e.className = ''; e.style.transitionDelay = i * 38 + 'ms'; }); void p.offsetWidth; const a = ++animes; setTimeout(() => { if (a === animes) l0.forEach(e => { e.style.transitionDelay = ''; }); }, nn * 38 + 900); } l0.forEach((e, i) => { e.className = i < b ? 'd' : 'm'; });
    $('ds-leg').textContent = c.seuil == null ? '' : c.n < c.seuil ? t('dsLm', { n: nb(c.seuil - c.n), u: dsQ(c.seuil - c.n, s) }) : c.n === c.seuil ? t('dsLe') : k > 1 ? t('dsLk', { k, u: us }) : t('dsL1', { u, a: c.seuil, b: c.n - c.seuil });
  };
  const maj = (o = {}) => {
    const c = calcDossier(v); $('ds-tot').textContent = fcfa(c.tot); $('ds-ai').textContent = fcfa(c.ap); $('ds-man').textContent = fcfa(c.man); z.querySelector('.ds-bar i').style.width = (c.tot ? c.ap / c.tot * 100 : 0) + '%';
    $('ds-r1').textContent = ouverte === 1 || !c.tot ? '' : fcfa(c.tot); $('ds-r2').textContent = ouverte === 2 || !v.ok ? '' : c.gain < 0 || c.seuil == null ? t('dsRev') : fcfa(c.gain);
    const pret = v.ok && c.pret; $('ds-resu').hidden = !pret; z.classList.toggle('pret', !!pret); $('ds-ok').textContent = t(pret && !o.saisie ? 'dsVoir' : pret ? 'dsVoir' : 'dsCalc'); if (!pret) $('ds-det').open = true;
    fe[1].classList.toggle('perte', !!pret && (c.gain < 0 || c.seuil == null)); if (!pret) return;
    if (!o.glisse) { const h = Math.max(40, (c.seuil || 0) * 2.2, c.n * 1.3), pas = 10 ** Math.floor(Math.log10(h)); $('ds-cur').max = Math.ceil(h / pas) * pas; } if (!o.glisse) $('ds-cur').value = c.n; if (document.activeElement !== $('ds-n')) $('ds-n').value = nb(c.n);
    if (c.seuil == null) { const e = $('ds-se'); e._id = (e._id || 0) + 1; e.dataset.v = 0; e.textContent = '?'; $('ds-se2').textContent = t('dsImp'); } else { $('ds-se2').textContent = t('dsSeuil', { u: dsQ(c.seuil, s) }); if (ouverte === 2 && +$('ds-se').dataset.v !== c.seuil || o.joue) { if (o.joue) $('ds-se').dataset.v = 0; compter($('ds-se'), c.seuil, 1500); } }
    ronds(c, o.joue); $('ds-ga').textContent = fcfa(Math.abs(c.gain)); $('ds-ga2').textContent = c.gain < 0 ? t('dsPe') : t('dsGa') + (c.gain > 0 && c.ap ? ' ' + t('dsRet', { n: nb(Math.ceil(c.ap / c.gain)) }) : '');
  };
  const ouvrir = (k, voir) => {
    ouverte = k; fe.forEach((x, i) => { const o = i + 1 === k; x.classList.toggle('on', o); corps[i].inert = !o; tetes[i].setAttribute('aria-expanded', o); }); maj({ joue: k === 2 && v.ok }); if (k === 3) { papier(); if (!etat) charger3(); else dessinerPaie(); }
    if (voir) scrollTo({ top: Math.max(0, z.getBoundingClientRect().top + scrollY - 120), behavior: ANIME ? 'smooth' : 'auto' });
  };
  /* --- Le PDF : acheter, attendre, télécharger --- */
  const charger3 = async () => {
    const b = $('ds-pay'); if (!etat) b.innerHTML = `<p class="aide">${t('chargement')}</p>`;
    try { const { data, error } = await sb.rpc('mon_dossier', { p_lieu: id, p_secteur: s }); if (error) throw error; if (moi !== jeton || !b.isConnected) return; const avant = etat; etat = data; if (data.donnees) { donnees = data.donnees; v.d = donnees; v.paye = true; sauver(); } papier(); dessinerPaie(); if (avant && avant.attente && data.paye) remettreFacture(true); }
    catch (e) { if (moi !== jeton || !b.isConnected) return; if (v.paye) { etat = { paye: true }; papier(); return dessinerPaie(); } b.innerHTML = erreurReprise(e, 'ds-rep'); $('ds-rep').onclick = charger3; }
  };
  const attendre = async () => { for (let n = 0; n < 200; n++) { await new Promise(ok => setTimeout(ok, n < 24 ? 5000 : 15000)); if (moi !== jeton || !z.isConnected || !etat || !etat.attente) return; if (!document.hidden) await charger3(); } };
  let guet = false, formulaire = false;
  const dessinerPaie = () => {
    const b = $('ds-pay'), c = calcDossier(v), pret = c.tot > 0 && v.ok && c.pret; if (!etat) return;
    if (etat.paye) { b.innerHTML = `<button type="button" class="btn btn-primary large" id="ds-tel">${ic('bas')}<span>${t('dsTel')}</span></button><p class="aide">${t('dsTelP')}</p>`; $('ds-tel').onclick = async () => { if (!pret) return toast(t('dsVide')); const q = $('ds-tel'); q.disabled = true; try { await pdfDossier(l, s, v, donnees); toast(t('pdfOk')); } catch (e) { console.error(e); toast(t('pdfKo')); } q.disabled = false; }; return; }
    if (etat.attente) { b.innerHTML = `<div class="avis">${t('dsAtt')}</div><p><button type="button" class="lien" id="ds-ann" style="min-height:48px">${t('fAnn')}</button></p>`; $('ds-ann').onclick = () => dialogue(t('fAnn'), `<p>${t('dsAnnP')}</p>`, [[t('fAnn'), async () => { const { error } = await sb.rpc('annuler_dossier_attente'); if (error) return toast(t(code(error))); formulaire = true; charger3(); }], [t('annuler')]]); if (!guet) { guet = true; attendre().finally(() => { guet = false; }); } return; }
    if (!pret) { b.innerHTML = `<div class="avis">${t('dsVide')}</div>`; return; }
    if (cat.invite) { b.innerHTML = `<p class="ds-p">${t('dsCpt')}</p><button type="button" class="btn btn-primary large" id="ds-cpt">${t('esCree')}</button>`; $('ds-cpt').onclick = versCompte; return; }
    if (!formulaire) { b.innerHTML = `${etat.refuse ? `<div class="avis">${t('payRefus')}</div>` : ''}<button type="button" class="btn btn-achat large" id="ds-ach">${t('dsPrix', { p: nb(etat.prix) })}</button><p class="aide">${t('dsPrixP')}</p>`; $('ds-ach').onclick = () => { formulaire = true; dessinerPaie(); $('ds-pay').scrollIntoView({ behavior: ANIME ? 'smooth' : 'auto', block: 'start' }); }; return; }
    const ops = [['airtel', 'Airtel Money', etat.compte.airtel], ['moov', 'Moov Money (Mobicash)', etat.compte.moov]].filter(o => o[2]);
    b.innerHTML = `<form class="form ds-form" novalidate><h4 class="ds-h">${t('pay1', { p: nb(etat.prix) })}</h4>${ops.map((o, i) => `<label class="op"><input type="radio" name="op" value="${o[0]}" ${i ? '' : 'checked'}><span>${o[1]}<span class="numero">${esc(o[2])}</span></span><button type="button" class="btn btn-secondary" data-copie="${esc(o[2])}">${t('paCop')}</button></label>`).join('')}${etat.compte.titulaire ? `<p class="aide">${t('titulaire')} : <b>${esc(etat.compte.titulaire)}</b></p>` : ''}<h4 class="ds-h">${t('pay2')}</h4><div class="field"><label for="ds-num">${t('payTel')}</label><input id="ds-num" type="tel" autocomplete="tel" value="${cat.telephone ? esc(telLisible(cat.telephone)) : ''}"></div><div class="field"><label for="ds-ref">${t('payRef')}</label><input id="ds-ref" autocapitalize="characters" autocomplete="off"><p class="aide">${t('payRefA')}</p></div><button class="btn btn-achat large">${t('paySend')}</button><p class="erreur" role="alert"></p></form>`;
    const f = b.firstChild, err = f.querySelector('.erreur'); f.querySelectorAll('[data-copie]').forEach(q => { q.onclick = async e => { e.preventDefault(); q.closest('.op').querySelector('input').checked = true; try { await navigator.clipboard.writeText(q.dataset.copie.replace(/\s/g, '')); toast(t('paCopie')); } catch { toast(q.dataset.copie); } }; });
    f.onsubmit = async e => { e.preventDefault(); err.textContent = ''; const tel = normaliser($('ds-num').value), q = f.querySelector('button.btn-achat'); if (!tel) { err.textContent = t('TELEPHONE_INVALIDE'); return; } q.disabled = true; try { const { error } = await sb.rpc('declarer_dossier', { p_lieu: id, p_secteur: s, p_operateur: f.elements.op.value, p_telephone: tel, p_reference: $('ds-ref').value }); if (error) throw error; formulaire = false; etat.attente = true; await charger3(); } catch (x) { err.textContent = t(code(x)); q.disabled = false; } };
  };
  const nombre = e => { const n = +e.value.replace(/\D/g, '').slice(0, 10) || 0, k = e.dataset.ch; if (n) v[k] = k === 'jo' ? Math.min(31, n) : n; else delete v[k]; };
  z.oninput = e => { const i = e.target; if (i.dataset.ch) { nombre(i); sauver(); $('ds-err').textContent = ''; maj({ saisie: 1 }); } else if (i.id === 'ds-cur') { v.n = +i.value; sauver(); maj({ glisse: 1 }); } else if (i.dataset.mot) { v[i.dataset.mot] = i.value.trim(); sauver(); clearTimeout(i._t); i._t = setTimeout(papier, 500); } };
  z.addEventListener('focusout', e => { const i = e.target; if (i.dataset.ch) { const n = v[i.dataset.ch]; i.value = n ? nb(n) : i.dataset.ch === 'n' ? '0' : ''; } });
  $('ds-ok').onclick = () => { const c = calcDossier(v); if (v.ok && c.pret) return ouvrir(3, true); if (!c.pret) { $('ds-err').textContent = t('dsOub'); $(c.pr ? 'ds-jo' : 'ds-pr').focus(); return; } v.ok = true; if (!v.n) v.n = c.seuil || 10; sauver(); $('ds-det').open = false; ouvrir(2, true); };
  z.querySelector('[data-va]').onclick = () => ouvrir(2, true);
  tetes.forEach((b, i) => { b.onclick = () => { if (ouverte === i + 1 || performance.now() < occupe) return; occupe = performance.now() + (ANIME ? 700 : 0); ouvrir(i + 1, true); }; });
  $('ds-det').open = !v.ok; ouvrir(1);
  if (performance.now() - pageLe < 2600) fe.forEach((x, i) => animer(x, [{ transform: `translateY(${innerHeight}px)` }, { transform: 'none' }], 1450, 100 + i * 160, POSE));
  if (document.fonts && document.fonts.load) Promise.all(['700 20px "Space Grotesk"', '400 20px "IBM Plex Sans"', '600 20px "IBM Plex Sans"'].map(f => document.fonts.load(f))).then(() => { if (ouverte === 3) papier(); }).catch(() => {});
}
/* ===================== PAIEMENT ===================== */
async function ouvrirForfaits() {
  const moi = ++jeton, tete = `<button type="button" class="retour" id="b-retour">${ic('gauche')}${t('retour')}</button>`;
  const brancher = () => { $('b-retour').onclick = () => { history.length > 1 ? history.back() : location.hash = ''; }; };
  poser(`${tete}<h2 class="titre">${t('fT')}</h2>${squelette(2)}`); brancher();
  let v; try { const { data, error } = await sb.rpc('mon_forfait', { p_appareil: APPAREIL }); if (error) throw error; v = data; } catch (e) { if (moi === jeton) { poser(`${tete}<h2 class="titre">${t('fT')}</h2>${erreurReprise(e, 'b-rep')}`, false); brancher(); $('b-rep').onclick = ouvrirForfaits; } return; }
  if (moi !== jeton) return;
  noterForfait(v); vueForfaits(v, tete, null); brancher();
}
/** Écran unique du forfait : en cours, prêt à démarrer, en vérification, ou à choisir. */
const LOQUET = '<svg class="ic loq" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function vueForfaits(v, tete, l, a) {
  const titre = x => `${tete}${l ? `<p class="sous" style="margin-bottom:6px">${esc(l.n)}</p>` : ''}<h2 class="titre">${x}</h2>`;
  /* Les cadenas s'ouvrent un par un avant d'entrer */
  const deverrouiller = async () => { const z = $('cles'); if (!z || !ANIME) return; for (const x of z.children) { x.classList.add('ouv'); animer(x, [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], 340); await new Promise(ok => setTimeout(ok, 120)); } await new Promise(ok => setTimeout(ok, 420)); };
  const agir = (b, appel) => async () => { b.disabled = true; $('err').textContent = ''; try { const { data, error } = await appel(); if (error) throw error; await deverrouiller(); noterForfait(data); if (l) return ouvrirLieu(l.id); if (apresForfait && location.hash === '#forfaits') { const i = apresForfait; apresForfait = ''; location.replace('#lieu=' + encodeURIComponent(i)); return; } onglet = 'explorer'; if (monIdee.retour) { monIdee.retour = false; versResultat = true; garderIdee(); location.hash = 'idee'; return; } if (location.hash) location.hash = ''; else afficher(); } catch (x) { if ($('err')) $('err').textContent = t(code(x)); b.disabled = false; } };
  if (v.actif && v.actif.ici) return poser(`${titre(t(v.actif.essai ? 'esCours' : 'fCours'))}<p class="sous">${t('fCoursP')}</p>`);
  if (v.actif) { poser(`${titre(t('fAutre'))}<p class="sous">${t('fAutreP')}</p><button type="button" class="btn btn-primary large" id="b-ici">${t('fIci')}</button><p class="erreur" id="err" role="alert"></p>`); const b = $('b-ici'); b.onclick = agir(b, () => sb.rpc('transferer_forfait', { p_appareil: APPAREIL })); return; }
  if (v.prets.length) {
    const f = v.prets[0], m = minutesTexte(f.minutes);
    poser(`${titre(t('fPret', { n: esc(nomF(f)) }))}<p class="coche"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14"/><path pathLength="1" d="m9 16.500 5 5 9-11"/></svg>${t('paOk')}</p><p class="sous">${t('fPretP', { m })}</p><div class="carte offre"><b>${m}</b><ul><li>${t('fZones')}</li><li>${t('fPdf', { n: f.pdf })}</li></ul></div><div class="cles" id="cles" aria-hidden="true">${['prixT', 'manqT', 'indT', 'contT'].map(k => `<div><svg viewBox="0 0 24 24"><path class="anse-c" d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="5" y="11" width="14" height="9" rx="2"/></svg><b>${t(k)}</b></div>`).join('')}</div><button type="button" class="btn btn-primary large" id="b-go" style="margin-top:16px">${t('fGo')}</button><p class="erreur" id="err" role="alert"></p>`);
    const b = $('b-go'); b.onclick = agir(b, () => sb.rpc('demarrer_forfait', { p_id: f.id, p_appareil: APPAREIL })); remettreFacture(); return;
  }
  if (v.attente) {
    poser(`${titre(t('fiT'))}<ol class="fil"><li class="ok"><b>${t('fi1')}</b></li><li class="cours"><b>${t('fi2')}</b>${t('fAtt')}</li><li><b>${t('fi3')}</b>${t('fi3p')}</li></ol><p><button type="button" class="lien" id="b-annuler" style="min-height:48px">${t('fAnn')}</button></p>`);
    $('b-annuler').onclick = () => dialogue(t('fAnn'), `<p>${t('fAnnP')}</p>`, [[t('fAnn'), async () => { const { error } = await sb.rpc('annuler_forfait_attente'); if (error) return toast(t(code(error))); afficher(false); }], [t('annuler')]]);
    guetter(); return;
  }
  const ops = [['airtel', 'Airtel Money', v.compte.airtel], ['moov', 'Moov Money (Mobicash)', v.compte.moov]].filter(o => o[2]);
  const seule = v.offres.length === 1;
  let choix = v.offres.find(o => o.code === vueForfaits.choix) || v.offres[0];
  if (l && a) {
    poser(`${tete}<h2 class="titre">${esc(l.n)}</h2><p class="sous">${l.c && lieu(l.c) ? esc(lieu(l.c).n) + ' · ' : ''}${esc(l.p)}</p><h3 class="sec">${t('apG')}</h3><div class="tuiles t3">${[[a.population ? nb(a.population) : t('nonPub'), a.population ? t('apHab', { v: esc(a.population_de) }) : t('apHabN')], [nb(a.nb_total), t('apCom', { r: nb(a.rayon_m / 1000) })], [nb(a.province_population), t('popProv')]].map(x => `<div class="kpi"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`);
    poserVerdict(l, null, a, choix); return;
  }
  if (cat.invite) { poser(`${titre(t('esFinT'))}<p class="sous">${t('esFinP', { p: nb(choix.prix), m: minutesTexte(choix.minutes) })}</p><button type="button" class="btn btn-primary large" id="b-cree">${t('esCree')}</button>`); $('b-cree').onclick = versCompte; return; }
  poser(`${titre(t(seule ? 'fT1' : 'fT'))}<p class="sous">${seule ? t('fP1', { p: nb(choix.prix), m: minutesTexte(choix.minutes) }) : t('fP')}</p>${v.refuse ? `<div class="avis">${t('payRefus')}</div>` : ''}
  <form class="carte" id="f-pay" novalidate><ol class="pas" aria-label="${t('pas2')}">${[1, 2, 3].map(n => `<li data-pas="${n}">${t('pas' + n)}</li>`).join('')}</ol>
    <div class="pas-z" id="pas-1">${seule ? '' : `<div class="offres" role="group" aria-label="${t('fT')}">${v.offres.map(o => `<button type="button" class="carte offre" data-offre="${esc(o.code)}" aria-pressed="${o === choix}"><span>${esc(nomF(o))}</span><strong>${nb(o.prix)} FCFA</strong><b>${minutesTexte(o.minutes)}</b></button>`).join('')}</div>`}<ul class="recap" id="recap"></ul><p class="aide" style="margin-bottom:16px">${t('paFrais')}</p><button type="button" class="btn btn-achat" data-vers="2">${t('paSuite')}</button></div>
    <div class="pas-z" id="pas-2" hidden><h3 id="p-1" tabindex="-1"></h3>${ops.map((o, i) => `<label class="op"><input type="radio" name="op" value="${o[0]}" ${i ? '' : 'checked'}><span>${o[1]}<span class="numero">${esc(o[2])}</span></span><button type="button" class="btn btn-secondary" data-copie="${esc(o[2])}">${t('paCop')}</button></label>`).join('')}${v.compte.titulaire ? `<p class="aide" style="margin:8px 0 16px">${t('titulaire')} : <b>${esc(v.compte.titulaire)}</b></p>` : ''}<button type="button" class="btn btn-achat" data-vers="3">${t('paFait')}</button><button type="button" class="btn btn-secondary" data-vers="1">${t('paPrec')}</button></div>
    <div class="pas-z form" id="pas-3" hidden><h3 tabindex="-1">${t('paConf')}</h3><div class="field"><label for="p-tel">${t('payTel')}</label><input id="p-tel" type="tel" autocomplete="tel" value="${cat.telephone ? esc(telLisible(cat.telephone)) : ''}" required></div><div class="field"><label for="p-ref">${t('payRef')}</label><input id="p-ref" autocapitalize="characters" autocomplete="off"><p class="aide">${t('payRefA')}</p></div>
    <button class="btn btn-achat" id="b-pay">${t('paySend')}</button><p class="erreur" id="err" role="alert"></p><button type="button" class="btn btn-secondary" data-vers="2">${t('paPrec')}</button></div></form>`);
  document.querySelectorAll('[data-offre]').forEach(b => { b.onclick = () => { choix = v.offres.find(o => o.code === b.dataset.offre); vueForfaits.choix = choix.code; document.querySelectorAll('[data-offre]').forEach(x => x.setAttribute('aria-pressed', x === b)); resumer(); }; });
  function resumer() {
    $('p-1').textContent = t('paEnv', { p: nb(choix.prix) });
    $('recap').innerHTML = [[t('paFor', { n: esc(nomF(choix)) }), nb(choix.prix) + ' FCFA'], [t('paDuree'), minutesTexte(choix.minutes)], [t('paAcces'), t('paToutes')], [t('paPdf'), choix.pdf]].map(x => `<li><span>${x[0]}</span><span>${x[1]}</span></li>`).join('') + `<li class="total"><span>${t('paTotal')}</span><span>${nb(choix.prix)} FCFA</span></li>`;
  }
  const etapeP = (n, voir) => { [1, 2, 3].forEach(k => { $('pas-' + k).hidden = k !== n; const p = document.querySelector(`[data-pas="${k}"]`); p.classList.toggle('fait', k < n); k === n ? p.setAttribute('aria-current', 'step') : p.removeAttribute('aria-current'); }); if (voir) { $('f-pay').scrollIntoView({ block: 'start', behavior: ANIME ? 'smooth' : 'auto' }); const h = $('pas-' + n).querySelector('h3'); if (h) h.focus({ preventScroll: true }); } };
  resumer(); etapeP(1);
  document.querySelectorAll('[data-vers]').forEach(b => { b.onclick = () => etapeP(+b.dataset.vers, true); });
  document.querySelectorAll('[data-copie]').forEach(b => { b.onclick = async e => { e.preventDefault(); b.closest('.op').querySelector('input').checked = true; try { await navigator.clipboard.writeText(b.dataset.copie.replace(/\s/g, '')); toast(t('paCopie')); } catch { toast(b.dataset.copie); } }; });
  $('f-pay').onsubmit = async e => {
    e.preventDefault(); const b = $('b-pay'); $('err').textContent = '';
    const tel = normaliser($('p-tel').value); if (!tel) { $('err').textContent = t('TELEPHONE_INVALIDE'); return; }
    b.disabled = true; b.classList.add('attend');
    try {
      const { error } = await sb.rpc('declarer_forfait', { p_offre: choix.code, p_operateur: document.querySelector('[name=op]:checked').value, p_telephone: tel, p_reference: $('p-ref').value });
      if (error) throw error;
      afficher(false);
    } catch (x) { if ($('err')) $('err').textContent = t(code(x)); b.disabled = false; b.classList.remove('attend'); }
  };
}

/* Pendant l'attente, on redemande l'état : toutes les 5 s, puis plus lentement */
async function guetter() {
  const moi = jeton;
  for (let n = 0; moi === jeton && n < 200; n++) {
    await new Promise(ok => setTimeout(ok, n < 24 ? 5000 : 15000));
    if (moi !== jeton || document.hidden) continue;
    try { const { data, error } = await sb.rpc('mon_forfait', { p_appareil: APPAREIL }); if (moi === jeton && !error && !data.attente) return afficher(false); } catch { /* réseau : on réessaie */ }
  }
}
const nomOp = o => o === 'airtel' ? 'Airtel Money' : 'Moov Money';
async function remettreFacture(dossier = false) {
  try {
    const { data, error } = await sb.rpc('mes_factures'); if (error) return;
    const f = data.find(x => x.offre && !x.remise && !!x.dossier === dossier); if (!f) return;
    await sb.rpc('facture_remise', { p_no: f.no });
    dialogue(t('merciT'), `${CADENAS.replace('{p}', nb(f.montant))}<p>${t(dossier ? 'dsMerci' : 'fMerciP', { p: nb(f.montant), n: esc(langue ? f.offre_en : f.offre), f: esc(f.no) })}</p>`, [[t('compris')], [t('retelecharger'), () => creerFacture(f)]]);
    creerFacture(f);
  } catch { /* la facture reste disponible dans Compte */ }
}
async function creerFacture(f) {
  try {
    if (!window.jspdf) await charger('vendor/jspdf.umd.min.js');
    const p = new window.jspdf.jsPDF({ unit: 'mm', format: 'a5' }), W = 148, M = 14, v = f.vendeur || {};
    const net = x => String(x ?? '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u202F\u00A0]/g, ' ').replace(/œ/g, 'oe');
    const e = (x, X, Y, o = {}) => { p.setFont('helvetica', o.gras ? 'bold' : 'normal'); p.setFontSize(o.t || 10.500); p.setTextColor(...(o.c || [25, 25, 25])); const l = p.splitTextToSize(net(x), o.w || W - 2 * M); p.text(l, X, Y, { align: o.a || 'left' }); return Y + l.length * (o.t || 10.500) * .45; };
    const gris = [95, 95, 95], vert = [18, 59, 44], or = [242, 195, 61];
    p.setFillColor(...vert); p.rect(0, 0, W, 27, 'F'); logoPdf(p, M, 5, 17); e('Invest Gabon', M + 21, 16, { gras: 1, t: 17, c: or }); e(t('facture'), W - M, 17, { gras: 1, t: 15, c: [255, 255, 255], a: 'right' });
    let y = 38; e(`${t('fNo')} : ${f.no}`, M, y, { gras: 1 }); e(`${t('fDate')} : ${new Date(f.le).toLocaleString(langue ? 'en-GB' : 'fr-FR', { timeZone: 'Africa/Libreville', dateStyle: 'short', timeStyle: 'short' })}`, W - M, y, { a: 'right' });
    y = 50; e(t('fVendeur'), M, y, { c: gris, t: 9 }); e(t('fClient'), 80, y, { c: gris, t: 9 }); y += 5.500;
    let a; // les factures émises avant l'ajout de l'entreprise gardent leur vendeur d'origine
    if (f.le >= '2026-12-23T17:00') { a = e(EDITEUR.nom, M, y, { gras: 1, w: 62 }); [EDITEUR.adresse, 'RCCM : ' + EDITEUR.rccm, 'NIF : ' + EDITEUR.nif, EDITEUR.tel.join(' / '), EDITEUR.mail, v.mentions].filter(Boolean).forEach(x => { a = e(x, M, a + .8, { w: 62, t: 9 }); }); }
    else { a = e(v.nom || 'Invest Gabon', M, y, { gras: 1, w: 60 }); a = e(v.telephone || '', M, a + .5, { w: 60 }); if (v.mentions) a = e(v.mentions, M, a + .5, { w: 60, t: 9 }); }
    const b = e(f.client ? '+' + f.client : '-', 80, y, { gras: 1, w: 54 });
    y = Math.max(a, b) + 7; p.setFillColor(235, 240, 236); p.rect(M, y - 5.500, W - 2 * M, 8.500, 'F'); e(t('fDesc'), M + 3, y, { gras: 1 }); e(t('fMontant'), W - M - 3, y, { gras: 1, a: 'right' });
    y += 10; e(`${nb(f.montant)} FCFA`, W - M - 3, y, { a: 'right' }); y = e(f.dossier ? t('dsFact', { s: nomSecteur(f.dossier.s), l: f.dossier.l }) : f.offre ? t('fFact', { n: langue ? f.offre_en : f.offre, m: minutesTexte(f.minutes), k: f.pdf }) : t('fAcces', { l: [f.lieu, f.commune, f.province].filter(Boolean).join(', ') }), M + 3, y, { w: 82 });
    y += 3; p.setDrawColor(200); p.line(M, y, W - M, y); y += 8; e(t('fTotal'), M + 3, y, { gras: 1, t: 13 }); e(`${nb(f.montant)} FCFA`, W - M - 3, y, { gras: 1, t: 13, a: 'right' });
    y += 13; [[t('fMoyen'), nomOp(f.operateur)], [t('fRef'), f.reference || '-'], [t('fPayeur'), '+' + f.telephone], ...(v.nom && f.le >= '2026-12-23T17:00' ? [[t('fEncaisse'), `${v.telephone || ''} (${v.nom})`]] : [])].forEach(([k, x]) => { e(k, M, y, { c: gris }); e(x, 58, y); y += 6.500; });
    p.setDrawColor(46, 125, 80); p.setLineWidth(.8); p.roundedRect(W - M - 32, y - 3, 32, 12, 2, 2); e(t('fPaye'), W - M - 16, y + 4.700, { gras: 1, t: 13, c: [46, 125, 80], a: 'center' });
    y += 17; y = e(t('fMerci'), M, y, { gras: 1, c: vert, t: 11.500 });
    e('Invest Gabon - invest-gabon.github.io/InvestGabon', W / 2, 201, { c: gris, t: 8.500, a: 'center' });
    p.save(`Facture ${f.no}.pdf`);
  } catch (x) { console.error(x); toast(t('pdfKo')); }
}

/* ===================== COMPTE ET ADMINISTRATION ===================== */
function vueCompte(entre) {
  poser(`<h2 class="titre">${t('compte')}</h2><svg class="profil" viewBox="0 0 132 132" aria-hidden="true">${[24, 36, 48, 60].map((r, i) => `<path class="anneau" pathLength="1" style="--i:${i};opacity:${1 - i * .22}" d="M66 ${66 - r}a${r} ${r} 0 1 1-.01 0"/>`).join('')}<g transform="translate(48 47) scale(1.5)">${IC.compte}</g></svg><p class="sous centre">${cat.admin ? 'Administrateur' : cat.invite ? t('esCompte') : '+' + esc(cat.telephone)}</p><div id="admin"></div>${cat.admin ? '' : cat.invite ? `<p><button type="button" class="btn btn-primary large" id="b-cree">${t('esCree')}</button></p>` : `<h3 class="sec">${t('factures')}</h3><div id="factures" style="margin-bottom:26px"><p class="aide">${t('chargement')}</p></div>`}
  <div class="reglage"><b>${t('thT')}</b><div class="bascule" role="group" aria-label="${t('thT')}">${[['auto', 'thAuto'], ['clair', 'thClair'], ['sombre', 'thSombre']].map(([k, n]) => `<button type="button" data-th="${k}" aria-pressed="${k === (lire('theme') || 'auto')}">${t(n)}</button>`).join('')}</div></div>
  <nav class="liens" style="margin-bottom:22px"><a href="#aide">${t('liAide')}${ic('droite')}</a>${cat.admin ? `<a href="#ajouter">Ajouter un commerce sur place${ic('droite')}</a>` : cat.reglages.paiement_actif ? `<a href="#forfaits">${t('cpF')}${ic('droite')}</a>` : ''}</nav><p><button type="button" class="btn btn-secondary large" id="b-sortir">${t(cat.invite ? 'esQuitte' : 'deconnexion')}</button></p><p><button type="button" class="lien" id="b-confid" style="min-height:48px">${t('confid')}</button></p>${cat.admin ? '' : `<p><button type="button" class="lien" id="b-suppr" style="min-height:48px">${t('supprimer')}</button></p>`}${pied()}<p class="aide">Version ${APP_VERSION}</p>`, entre);
  $('b-ml').onclick = mentionsLegales;
  document.querySelectorAll('[data-th]').forEach(b => { b.onclick = () => changerTheme(b.dataset.th); });
  $('b-sortir').onclick = () => { ['dossiers', 'projet'].forEach(k => garder(k, null)); sortir(); }; $('b-confid').onclick = confidentialite;
  if ($('b-cree')) $('b-cree').onclick = versCompte;
  if (!cat.admin && !cat.invite) vueFactures();
  if (cat.admin) vueAdmin(); else $('b-suppr').onclick = () => dialogue(t('supprimer'), `<p>${t('supprimerQ')}</p>`, [[t('supprimer'), async () => { const { error } = await sb.rpc('supprimer_mon_compte'); if (error) return toast(t(code(error))); ['dossiers', 'projet'].forEach(k => garder(k, null)); await sortir(); toast(t('supprime')); }], [t('annuler')]]);
}
async function vueFactures() {
  let l = []; try { const { data, error } = await sb.rpc('mes_factures'); if (error) throw error; l = data; } catch (e) { if ($('factures')) $('factures').innerHTML = `<p class="aide">${t(code(e))}</p>`; return; }
  const z = $('factures'); if (!z) return;
  z.innerHTML = l.length ? l.map((f, i) => `<div class="contact"><b>${esc(f.lieu)} · ${nb(f.montant)} FCFA</b><small>${esc(f.no)} · ${new Date(f.le).toLocaleDateString(langue ? 'en-GB' : 'fr-FR')}</small><button type="button" class="btn btn-secondary" data-f="${i}">${t('retelecharger')}</button></div>`).join('') : `<p class="aide">${t('factVide')}</p>`;
  z.querySelectorAll('[data-f]').forEach(b => b.onclick = () => creerFacture(l[+b.dataset.f]));
}
async function sortir() { fermerAnnonce(); try { await sb.auth.signOut({ scope: 'local' }); } catch { /* déjà déconnecté */ } session = null; cat = null; forfait = null; fiches = {}; classements = {}; payesP = []; infos = null; clients = null; monIdee = idVide(); ['cat', 'fiches', 'infos', 'idee'].forEach(k => garder(k, null)); onglet = 'explorer'; mode = 'connecter'; if (location.hash) history.replaceState(null, '', location.pathname + location.search); afficher(); }
async function vueAdmin() {
  const [a, z] = await Promise.all([sb.rpc('admin_tableau'), sb.from('zones').select('id,city,neighborhood,sector').order('created_at')]); const h = $('admin'); if (!h) return;
  if (a.error) { h.innerHTML = `<p class="erreur">${t(code(a.error))}</p>`; return; }
  const d = a.data, r = d.reglages;
  h.innerHTML = `<div class="duo" style="margin:0 0 22px"><div class="kpi"><b>${nb(d.comptes)}</b><span>comptes créés</span></div><div class="kpi"><b>${nb(d.consultations)}</b><span>lieux consultés</span></div><div class="kpi"><b>${nb(d.encaisse)}</b><span>FCFA validés</span></div><div class="kpi"><b>${d.attente.length}</b><span>paiements à vérifier</span></div></div>
  <h3 class="sec">Paiements à vérifier</h3>${d.attente.length ? d.attente.map(p => `<div class="contact"><b>${esc(p.lieu)} · ${nb(p.montant)} FCFA</b><small>${p.operateur === 'airtel' ? 'Airtel Money' : 'Moov Money'} · +${esc(p.telephone)}<br>Référence : <span class="numero" style="font-size:15px">${esc(p.reference || 'non indiquée')}</span><br>${new Date(p.le).toLocaleString('fr-FR')}</small><div class="btns"><button type="button" class="btn btn-primary" style="width:auto" data-ok="${p.id}">Argent reçu, débloquer</button><button type="button" class="btn btn-secondary" data-non="${p.id}">Non reçu</button></div></div>`).join('') : '<p class="aide">Aucun paiement en attente.</p>'}
  <h3 class="sec">Réglages du paiement</h3><form class="carte form" id="f-reg"><label class="case" style="margin-top:0"><input type="checkbox" id="r-actif" ${r.paiement_actif ? 'checked' : ''}><span>Faire payer l'accès (forfaits)</span></label>
  <div class="field"><label for="r-airtel">Numéro Airtel Money</label><input id="r-airtel" type="tel" value="${esc(r.airtel_numero)}"></div><div class="field"><label for="r-moov">Numéro Moov Money (Mobicash)</label><input id="r-moov" type="tel" value="${esc(r.moov_numero)}"></div><div class="field"><label for="r-tit">Nom affiché du titulaire</label><input id="r-tit" value="${esc(r.titulaire)}"></div><button class="btn btn-primary">Enregistrer</button></form>
  <h3 class="sec">Forfait</h3><p class="aide" style="margin-bottom:12px">Un changement vaut pour les prochains achats. Les forfaits déjà payés ne changent pas.</p>${d.offres.map(o => `<form class="carte form" data-of="${esc(o.code)}" style="margin-bottom:12px"><b>${esc(o.nom)}</b><div class="trois"><div class="field"><label for="o-p-${o.code}">Prix (FCFA)</label><input id="o-p-${o.code}" name="prix" type="number" min="1" max="500000" required value="${o.prix}"></div><div class="field"><label for="o-m-${o.code}">Minutes</label><input id="o-m-${o.code}" name="minutes" type="number" min="5" max="1440" required value="${o.minutes}"></div><div class="field"><label for="o-f-${o.code}">Fiches PDF</label><input id="o-f-${o.code}" name="pdf" type="number" min="0" max="100" required value="${o.pdf_max}"></div></div><button class="btn btn-primary">Enregistrer</button></form>`).join('')}
  ${d.dossier ? `<h3 class="sec">Dossier PDF</h3><p class="aide" style="margin-bottom:12px">${nb(d.dossiers)} dossier${d.dossiers > 1 ? 's' : ''} vendu${d.dossiers > 1 ? 's' : ''}. Un client paie une fois par projet.</p><form class="carte form" id="f-dos" style="margin-bottom:12px"><div class="field"><label for="d-prix">Prix (FCFA)</label><input id="d-prix" type="number" min="1" max="500000" required value="${d.dossier.prix}"></div><button class="btn btn-primary">Enregistrer</button></form>` : ''}
  <h3 class="sec">Déblocage automatique</h3><p class="aide">Votre téléphone Android transfère les SMS Airtel Money à l'application, qui prépare le forfait sans vous. Installez l'application MacroDroid, puis copiez ces trois éléments dans la macro.</p>
  <div class="contact"><b>1. Adresse</b><small style="word-break:break-all">${URL_SB}/functions/v1/sms-paiement</small><button type="button" class="btn btn-secondary" data-copie="${URL_SB}/functions/v1/sms-paiement">Copier</button></div>
  <div class="contact"><b>2. Clé secrète (en-tête x-cle)</b><small>Ne la montrez à personne : elle permet de débloquer des lieux.</small><div class="btns"><button type="button" class="btn btn-secondary" data-copie="${esc(r.cle_sms)}">Copier la clé</button><button type="button" class="btn btn-secondary" id="b-cle">Changer la clé</button></div></div>
  <div class="contact"><b>3. Contenu du message</b><small>{sms_number}<br>{sms_message}</small><button type="button" class="btn btn-secondary" data-copie="{sms_number}\n{sms_message}">Copier</button></div>
  <h3 class="sec">Derniers SMS reçus par l'application</h3>${d.sms.length ? d.sms.map(x => `<div class="contact"><b>${{ recu: 'En attente du client', utilise: 'Paiement validé', rejete: 'Ignoré' }[x.etat]}${x.montant ? ' · ' + nb(x.montant) + ' FCFA' : ''}</b><small>${/^[{\[]/.test(x.expediteur) ? `Essai de MacroDroid le ${new Date(x.le).toLocaleString('fr-FR')} : l'adresse et la clé sont bonnes, mais aucun vrai SMS n'était joint.` : `Expéditeur : ${esc(x.expediteur)} · ${new Date(x.le).toLocaleString('fr-FR')}<br>${esc(x.texte)}`}</small></div>`).join('') : '<p class="aide">Aucun SMS reçu pour le moment.</p>'}
  <form class="carte form" id="f-auto" style="margin-top:14px"><div class="field"><label for="a-exp">Expéditeurs acceptés</label><input id="a-exp" value="${esc(r.expediteurs)}"><p class="aide">Le nom exact affiché en haut des SMS Airtel Money. Séparez par une virgule. Un numéro de téléphone ordinaire est toujours refusé.</p></div><div class="field"><label for="a-men">Mention supplémentaire sur la facture (facultatif)</label><input id="a-men" value="${esc(r.mentions)}"></div><button class="btn btn-primary">Enregistrer</button></form>
  <h3 class="sec">Projets et prix repérés</h3><form class="carte form" id="f-zone"><div class="field"><label for="z-v">Ville</label><select id="z-v">${cat.lieux.filter(l => l.t === 'ville').map(l => `<option>${esc(l.n)}</option>`).join('')}</select></div><div class="field"><label for="z-q">Quartier ou zone</label><input id="z-q" required></div><div class="field"><label for="z-s">Secteur</label><select id="z-s">${secteurs.map(s => `<option value="${s.code}">${esc(s.nom)}</option>`).join('')}</select></div><div class="field"><label for="z-i">Projet ou constat</label><input id="z-i" required></div><div class="field"><label for="z-o">Source et date</label><input id="z-o" required></div><div class="field"><label for="z-p">Prix au m² (FCFA, facultatif)</label><input id="z-p" type="number" min="0"></div><div class="field"><label for="z-po">Source du prix</label><input id="z-po"></div><button class="btn btn-primary">Ajouter</button></form>
  <details style="margin:14px 0 24px"><summary class="lien" style="min-height:48px;padding:12px 0">Voir et supprimer (${(z.data || []).length})</summary>${(z.data || []).map(x => `<div class="contact"><b>${esc(x.neighborhood)}</b><small>${esc(x.city)} · ${esc(nomSecteur(x.sector))}</small><button type="button" class="btn-tiny danger" data-zone="${x.id}">Supprimer</button></div>`).join('')}</details>`;
  const agir = async (q, ok) => { const { error } = await q; toast(error ? (String(error.message).includes('NUMERO_REQUIS') ? 'Indiquez au moins un numéro pour recevoir les paiements.' : t(code(error))) : ok); if (!error) vueAdmin(); };
  h.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { b.disabled = true; agir(sb.rpc('admin_traiter', { p_id: +b.dataset.ok, p_ok: true }), 'Paiement validé.'); });
  h.querySelectorAll('[data-non]').forEach(b => b.onclick = () => dialogue('Paiement non reçu ?', '<p>La personne devra déclarer un nouveau paiement.</p>', [['Confirmer', () => agir(sb.rpc('admin_traiter', { p_id: +b.dataset.non, p_ok: false }), 'Paiement refusé.')], [t('annuler')]]));
  h.querySelectorAll('[data-zone]').forEach(b => b.onclick = () => dialogue('Supprimer ce projet ?', '<p>Il disparaîtra des fiches.</p>', [['Supprimer', () => agir(sb.from('zones').delete().eq('id', b.dataset.zone), 'Projet supprimé.')], [t('annuler')]]));
  h.querySelectorAll('[data-copie]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copie); toast('Copié.'); } catch { toast('Copie impossible sur ce navigateur. Ouvrez la page dans Chrome.'); } });
  $('b-cle').onclick = () => dialogue('Changer la clé ?', '<p>Il faudra copier la nouvelle clé dans MacroDroid, sinon les paiements ne se débloqueront plus tout seuls.</p>', [['Changer la clé', () => agir(sb.rpc('admin_auto', { p_expediteurs: $('a-exp').value, p_mentions: $('a-men').value, p_nouvelle_cle: true }), 'Clé changée.')], [t('annuler')]]);
  $('f-auto').onsubmit = e => { e.preventDefault(); agir(sb.rpc('admin_auto', { p_expediteurs: $('a-exp').value, p_mentions: $('a-men').value, p_nouvelle_cle: false }), 'Réglages enregistrés.'); };
  h.querySelectorAll('[data-of]').forEach(f => { f.onsubmit = e => { e.preventDefault(); const q = f.elements; agir(sb.rpc('admin_offre', { p_code: f.dataset.of, p_prix: +q.prix.value, p_minutes: +q.minutes.value, p_pdf: +q.pdf.value }), 'Forfait enregistré.'); }; });
  if ($('f-dos')) $('f-dos').onsubmit = e => { e.preventDefault(); agir(sb.rpc('admin_offre', { p_code: 'dossier', p_prix: +$('d-prix').value, p_minutes: d.dossier.minutes, p_pdf: d.dossier.pdf_max }), 'Prix enregistré.'); };
  $('f-reg').onsubmit = e => { e.preventDefault(); agir(sb.rpc('admin_reglages', { p_actif: $('r-actif').checked, p_prix: r.prix, p_airtel: $('r-airtel').value, p_moov: $('r-moov').value, p_titulaire: $('r-tit').value }), 'Réglages enregistrés.'); };
  $('f-zone').onsubmit = e => { e.preventDefault(); agir(sb.from('zones').insert({ city: $('z-v').value, neighborhood: $('z-q').value.trim(), sector: $('z-s').value, signal: $('z-i').value.trim(), signal_source: $('z-o').value.trim(), price_m2: $('z-p').value ? +$('z-p').value : null, price_source: $('z-po').value.trim() || null, price_date: $('z-p').value ? new Date().toISOString().slice(0, 10) : null }), 'Projet ajouté.'); };
}

/* ===================== RELEVÉ SUR PLACE (administrateur) =====================
   Le nom, le type et la position GPS. Sans réseau, l'ajout attend sur le téléphone et part tout seul plus tard. */
const TYPES_RELEVE = { commerce: ['convenience', 'grocery', 'supermarket', 'marketplace', 'bakery', 'butcher', 'greengrocer', 'beverages', 'hardware', 'clothes', 'shoes', 'tailor', 'hairdresser', 'beauty', 'mobile_phone', 'electronics', 'furniture', 'laundry', 'dry_cleaning', 'copyshop', 'kiosk'], resto: ['restaurant', 'fast_food', 'cafe', 'bar', 'nightclub'], ecole: ['school', 'kindergarten', 'college', 'university', 'driving_school'], sante: ['clinic', 'hospital', 'pharmacy', 'doctors', 'dentist'], banque: ['bank', 'atm', 'money_transfer'], hotel: ['hotel', 'motel', 'guest_house'], auto: ['fuel', 'car_repair', 'tyres', 'car_parts', 'car_wash', 'car'] };
const nouvelId = () => { const o = crypto.getRandomValues(new Uint8Array(16)); o[6] = o[6] & 15 | 64; o[8] = o[8] & 63 | 128; return Array.from(o, x => x.toString(16).padStart(2, '0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-'); };
const enFile = () => lire('releves') || [];
const envoyerReleve = (x, force) => sb.rpc('admin_ajouter_adresse', { p_id: x.id, p_nom: x.n, p_type: x.v, p_lat: x.la, p_lon: x.lo, p_precision: x.p, p_force: !!force });
let envoiEnCours = false;
async function viderFile() {
  if (envoiEnCours || !session || !cat || !cat.admin || !enFile().length) return; envoiEnCours = true; let n = 0;
  try {
    for (const x of enFile()) {
      const { error } = await envoyerReleve(x, true); if (error && code(error) === 'RESEAU') break;
      if (error && !/NOM_REQUIS|TYPE_INVALIDE|HORS_GABON|GPS_IMPRECIS/.test(code(error))) break; // autre souci : on garde l'ajout
      garder('releves', enFile().filter(q => q.id !== x.id)); if (!error) n++;
    }
  } catch { /* réseau : l'ajout reste en attente */ }
  envoiEnCours = false; if (n) { toast(`${n} commerce(s) en attente envoyé(s).`); if (location.hash === '#ajouter') listeReleves(); }
}
addEventListener('online', viderFile);
let veille = null;
const arreterVeille = () => { if (veille != null) { navigator.geolocation.clearWatch(veille); veille = null; } };
addEventListener('hashchange', () => { if (location.hash !== '#ajouter') arreterVeille(); });
async function listeReleves() {
  const z = $('releves'); if (!z) return; const f = enFile(); let d = null;
  try { const { data, error } = await sb.rpc('admin_adresses'); if (error) throw error; d = data; } catch { /* hors ligne */ }
  if (!z.isConnected) return;
  const nom = v => esc(T['v_' + v] ? t('v_' + v) : v);
  z.innerHTML = `${f.length ? `<div class="avis">${f.length} commerce(s) en attente de réseau. Ils partiront tout seuls quand l'application sera ouverte avec du réseau.</div>` : ''}<h3 class="sec">Ajoutés par vous${d ? ' : ' + nb(d.total) : ''}</h3>${!d ? '<p class="aide">Liste indisponible sans réseau.</p>' : d.liste.length ? d.liste.map(x => `<div class="contact"><b>${esc(x.n)}</b><small>${nom(x.v)} · ${esc(x.lieu)} · ${heure(x.le)} · GPS à ${x.p} m près</small><button type="button" class="btn btn-secondary" data-retirer="${esc(x.id)}">Retirer</button></div>`).join('') : '<p class="aide">Aucun pour le moment.</p>'}`;
  z.querySelectorAll('[data-retirer]').forEach(b => { b.onclick = () => dialogue('Retirer ce commerce ?', '<p>Il disparaîtra de la carte et des calculs.</p>', [['Retirer', async () => { const { error } = await sb.rpc('admin_retirer_adresse', { p_id: b.dataset.retirer }); toast(error ? t(code(error)) : 'Commerce retiré.'); if (!error) listeReleves(); }], [t('annuler')]]); });
}
function vueAjouter() {
  poser(`<button type="button" class="retour" id="b-retour">${ic('gauche')}${t('retour')}</button><h2 class="titre">Ajouter un commerce</h2><p class="sous">Placez-vous devant l'entrée. La position GPS du téléphone sera enregistrée.</p>
  <form class="carte form" id="f-aj" novalidate><div class="field"><label for="aj-n">Nom du commerce</label><input id="aj-n" maxlength="80" autocomplete="off" required></div>
  <div class="field"><label for="aj-t">Type</label><select id="aj-t" required><option value="">Choisir</option>${Object.entries(TYPES_RELEVE).map(([c, l]) => `<optgroup label="${t('c_' + c)}">${l.map(v => `<option value="${v}">${esc(t('v_' + v))}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <p class="gps" id="aj-g" role="status"><i></i><span>Recherche de votre position…</span></p>
  <button class="btn btn-primary large" id="aj-b" disabled>Enregistrer ici</button><p class="erreur" id="err" role="alert"></p></form><div id="releves"></div>`);
  $('b-retour').onclick = () => { onglet = 'explorer'; location.hash = ''; };
  let pos = null; const g = $('aj-g'), b = $('aj-b');
  const dire = (cls, x) => { if (!g.isConnected) return; g.className = 'gps ' + cls; g.querySelector('span').textContent = x; };
  arreterVeille();
  if (navigator.geolocation) veille = navigator.geolocation.watchPosition(p => {
    if (!g.isConnected) return arreterVeille();
    pos = { la: p.coords.latitude, lo: p.coords.longitude, p: Math.ceil(p.coords.accuracy), le: Date.now() };
    b.disabled = pos.p > 100 || !!b.dataset.occupe;
    dire(pos.p <= 25 ? 'bon' : pos.p <= 100 ? 'moyen' : '', pos.p <= 25 ? `Position précise, à ${pos.p} m près.` : pos.p <= 100 ? `Position à ${pos.p} m près. Attendez un peu pour faire mieux.` : `Position trop imprécise (${pos.p} m). Restez à ciel ouvert.`);
  }, e => { pos = null; b.disabled = true; dire('', e.code === 1 ? 'Autorisez la localisation pour ce site dans Chrome.' : 'Position introuvable. Vérifiez que le GPS est allumé.'); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  else dire('', 'Ce téléphone ne donne pas de position GPS.');
  const libre = () => { delete b.dataset.occupe; b.textContent = 'Enregistrer ici'; b.disabled = !pos || pos.p > 100; };
  const fini = x => { toast(x); if (!b.isConnected) return; $('aj-n').value = ''; $('aj-t').value = ''; libre(); listeReleves(); };
  const mettreEnFile = x => { const l = [...enFile(), x]; garder('releves', l); if (enFile().length === l.length) fini('Pas de réseau : commerce gardé sur ce téléphone, il partira plus tard.'); else { $('err').textContent = 'Ce téléphone ne peut pas garder l\'ajout. Réessayez avec du réseau.'; libre(); } };
  const envoyer = async (x, force) => {
    b.disabled = true; b.dataset.occupe = '1'; b.textContent = 'Enregistrement…';
    try {
      const { data, error } = await envoyerReleve(x, force); if (error) throw error;
      if (data.doublon != null) { libre(); return dialogue('Déjà répertorié ?', `<p>Un commerce semblable existe à ${data.m} m : <b>${esc(data.doublon || t('ptsSans'))}</b>.</p>`, [['C\'est un autre commerce', () => envoyer(x, true)], ['C\'est le même, annuler']]); }
      fini('Commerce ajouté sur la carte.');
    } catch (e) { if (code(e) === 'RESEAU') return mettreEnFile(x); if ($('err')) $('err').textContent = t(code(e)); libre(); }
  };
  $('f-aj').onsubmit = e => {
    e.preventDefault(); $('err').textContent = ''; const n = $('aj-n').value.trim(), v = $('aj-t').value;
    if (!n || !v) { $('err').textContent = t(!n ? 'NOM_REQUIS' : 'TYPE_INVALIDE'); return; }
    if (!pos || pos.p > 100) { $('err').textContent = t('GPS_IMPRECIS'); return; }
    envoyer({ id: nouvelId(), n, v, la: pos.la, lo: pos.lo, p: pos.p }, false);
  };
  listeReleves(); viderFile();
}

/* ===================== INSTALLATION ===================== */
let invitation = window.__invitation || null, etatInst = 'installer';
const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), ANDROID = /Android/i.test(UA);
const INTEGRE = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Snapchat|TikTok|Telegram/i.test(UA) || (ANDROID && /; wv\)/.test(UA));
$('btn-installer').classList.toggle('hidden', matchMedia('(display-mode: standalone)').matches || navigator.standalone === true);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invitation = e; });
addEventListener('appinstalled', () => { invitation = null; $('btn-installer').classList.add('hidden'); toast(t('installee'), 7000); });
const attendreInvitation = ms => invitation ? Promise.resolve() : new Promise(ok => { const fin = () => { removeEventListener('beforeinstallprompt', plus); ok(); }, plus = () => setTimeout(fin, 0); addEventListener('beforeinstallprompt', plus); setTimeout(fin, ms); });
const etatBouton = e => { etatInst = e; $('btn-installer').disabled = e === 'attente'; majBoutons(); };
$('btn-installer').onclick = async () => {
  if (INTEGRE) {
    const lien = `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.href)};end`;
    return dialogue(t('installer'), `<p>${t('integre')}</p><p>${t(ANDROID ? 'integreA' : 'integreI')}</p>`, ANDROID ? [[t('ouvrirChrome'), () => { location.href = lien; }], [t('fermer')]] : [[t('compris')]]);
  }
  const touche = Date.now();
  if (!invitation && 'onbeforeinstallprompt' in window) { etatBouton('attente'); await attendreInvitation(4000); etatBouton('installer'); }
  if (invitation) {
    if (Date.now() - touche > 3500) return etatBouton('encore'); // Chrome exige un toucher récent
    try { await invitation.prompt(); await invitation.userChoice; invitation = null; return etatBouton('installer'); }
    catch (e) { if (e && e.name === 'NotAllowedError') return etatBouton('encore'); invitation = null; etatBouton('installer'); }
  }
  try { if (navigator.getInstalledRelatedApps && (await navigator.getInstalledRelatedApps()).length) return dialogue(t('dejaT'), `<p>${t('dejaP')}</p>`, [[t('compris')]]); } catch { /* non pris en charge */ }
  dialogue(t('installer'), `<ol>${ETAPES[IOS ? 'ios' : /SamsungBrowser/.test(UA) ? 'samsung' : ANDROID ? 'android' : 'pc'][langue].map(e => `<li>${e}</li>`).join('')}</ol>`, [[t('compris')]]);
};

/* ===================== MISES À JOUR ===================== */
let majEnCours = false, versionDispo = null;
function majBoutons() { $('txt-installer').textContent = t(etatInst); $('txt-maj').textContent = t(majEnCours ? 'majEnCours' : versionDispo ? 'majNouvelle' : 'maj'); $('btn-maj').classList.toggle('nouveau', !!versionDispo); }
async function chercherVersion() {
  try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store', signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined }); if (!r.ok) return false; const { version } = await r.json(); versionDispo = version && version !== APP_VERSION ? version : null; majBoutons(); return true; } catch { return false; }
}
$('btn-maj').onclick = async () => {
  if (majEnCours) return;
  majEnCours = true; $('btn-maj').disabled = true; $('btn-maj').classList.add('en-cours'); majBoutons();
  const l = document.querySelector('.brand-mark'); l.classList.remove('saute'); void l.getBoundingClientRect(); l.classList.add('saute');
  const [ok] = await Promise.all([chercherVersion(), new Promise(r => setTimeout(r, 600))]);
  let donnees = true;
  if (ok && !versionDispo && session) donnees = await chargerCatalogue();
  majEnCours = false; $('btn-maj').disabled = false; $('btn-maj').classList.remove('en-cours'); majBoutons();
  if (versionDispo) { toast(t('majTrouvee')); try { const g = await navigator.serviceWorker.getRegistration(); if (g) await g.update(); } catch { /* sans service worker */ } location.replace(location.pathname + '?maj=' + encodeURIComponent(versionDispo) + '-' + Date.now()); return; }
  toast(t(ok && donnees ? 'majOk' : 'majKo')); if (ok && donnees && session) { afficher(false); releverInfos(false); }
};
document.addEventListener('visibilitychange', () => { if (!document.hidden) chercherVersion(); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('service-worker.js').catch(() => {});

/* ===================== DÉMARRAGE ===================== */
async function chargerCatalogue() {
  try {
    const [c, s] = await Promise.all([sb.rpc('catalogue'), sb.from('secteurs').select('code,nom,nom_en,tendance,explication,source,date_source').order('tendance', { ascending: false }).order('ordre')]);
    if (c.error) throw c.error; if (s.error) throw s.error;
    cat = c.data; secteurs = s.data; horsLigne = false; garder('cat', cat); garder('secteurs', secteurs); viderFile(); return true;
  } catch (e) {
    if (/COMPTE_REQUIS|JWT/i.test(e.message || '')) { await sortir(); return false; }
    cat = cat || lire('cat'); horsLigne = !!cat; return false;
  }
}
async function demarrer() {
  const garde = lire('cat'); if (garde && garde.lieux) cat = garde;
  let accorde = false;
  try { accorde = (await navigator.permissions.query({ name: 'geolocation' })).state === 'granted'; } catch { /* non pris en charge */ }
  const [ok] = await Promise.all([chargerCatalogue(), accorde ? localiser() : 0]);
  if (!session) return;
  if (!ok && !cat) { poser(`<p class="vide">${t('RESEAU')}</p><button type="button" class="btn btn-primary" id="b-re">${t('maj')}</button>`); $('b-re').onclick = demarrer; return; }
  await pointForfait(); if (!session) return;
  if (cat && cat.admin && new URLSearchParams(location.search).has('alarme')) { onglet = 'clients'; history.replaceState(null, '', location.pathname); }
  afficher(); releverInfos(false); signalerVisite();
  // Les photos des onglets arrivent d'avance, sans bruit, sauf en économie de données
  if (!(navigator.connection || {}).saveData) setTimeout(() => ['a', 'r', 'c', 'n'].forEach(k => { new Image().src = `paysages/${PHOTOS[k]}.webp`; }), 2500);
}
$('lang-fr').onclick = () => { langue = 0; garder('langue', 'fr'); afficher(false); };
$('lang-en').onclick = () => { langue = 1; garder('langue', 'en'); afficher(false); };
$('onglets').onclick = e => { const b = e.target.closest('[data-onglet]'); if (!b) return; onglet = b.dataset.onglet; if (location.hash) location.hash = ''; else { afficher(); scrollTo(0, 0); } };
$('vue').addEventListener('click', e => { const b = e.target.closest('[data-lieu]'); if (b) location.hash = 'lieu=' + encodeURIComponent(b.dataset.lieu); });
// La page s'anime quand l'ouverture s'efface, pas cachée derrière
$('ouverture').addEventListener('decouvre', () => { const v = $('vue'); if (!v.classList.contains('entre')) return; v.classList.remove('entre'); void v.offsetWidth; v.classList.add('entre'); relief(); });
(async () => {
  afficher(false);
  if (!sb) { $('vue').insertAdjacentHTML('afterbegin', `<div class="avis">${t('RESEAU')}</div>`); return; }
  const { data } = await sb.auth.getSession(); session = data.session;
  if (session) { afficher(false); const essai = await essaiCompte(); await demarrer(); if (session && essai === 'OUVERT' && forfaitIci()) toast(t('esOffert', { m: t('esDur') }), 9000); }
  chercherVersion();
})();
