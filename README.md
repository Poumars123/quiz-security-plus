# 🛡️ CompTIA Security+ SY0-701 - Simulateur d'examen

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Questions](https://img.shields.io/badge/questions-110-orange)

Un simulateur d'examen complet pour la certification **CompTIA Security+ SY0-701**. Interface en français, questions en anglais (comme l'examen réel), avec timer, animations et revue détaillée des erreurs.

---

## ✨ Fonctionnalités

| Fonctionnalité | Description |
|:---|:---|
| 📝 **110 questions** | Couvre les 5 domaines officiels avec pondération réelle |
| 🎲 **Ordre aléatoire** | Questions mélangées à chaque session |
| ⏱️ **Timer 90 minutes** | Chronomètre identique à l'examen réel |
| 🌓 **Mode sombre/clair** | Confortable pour les longues sessions de révision |
| 🎨 **Animations visuelles** | Feedback vert/rouge uniquement au clic sur "Suivant" |
| 📊 **Résultats détaillés** | Score /900, score par domaine, liste des erreurs |
| 📖 **Explications en français** | Comprendre chaque erreur après l'examen |
| 📱 **Responsive** | Fonctionne sur mobile, tablette et desktop |

---

## 📋 Pondération des domaines

| Domaine | Pourcentage | Nombre de questions |
|:---|:---:|:---:|
| 1.0 General Security Concepts | 12% | ~13 |
| 2.0 Threats, Vulnerabilities & Mitigations | 22% | ~24 |
| 3.0 Security Architecture | 18% | ~20 |
| 4.0 Security Operations | 28% | ~31 |
| 5.0 Security Program Management | 20% | ~22 |

---

## 🚀 Installation

### Prérequis
- [Visual Studio Code](https://code.visualstudio.com/)
- Extension [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)


### 📁 Structure des fichiers
quiz-security-plus/
├── index.html          # Structure HTML (navbar, pages, footer)
├── style.css           # Design, thème sombre/clair, animations
├── questions.js        # 110 questions + explications français
├── script.js           # Logique examen, timer, résultats
└── README.md           # Ce fichier

🎮 Comment utiliser
1. Page d'accueil
Voir la pondération des domaines

Activer/désactiver le timer (90 min)

Activer/désactiver les sons

2. Pendant l'examen
Clique sur une réponse → la case devient bleue (sélection)

Clique sur "Suivant" → animation verte (bonne réponse) ou rouge (mauvaise réponse)

Tu ne vois PAS la correction immédiatement → comme l'examen réel !

Le timer s'affiche en haut à droite

La barre de progression montre ton avancement

3. À la fin
Score sur 900 (750 requis pour réussir)

Score par domaine (voir tes points faibles)

Liste détaillée des erreurs avec explications en français

Bouton "Nouvel examen" pour recommencer avec des questions aléatoires

🎨 Aperçu des couleurs
Élément	Couleur
Thème sombre	#0a0a1a à #0f0f2a
Thème clair	#f0f2f5 à #e0e5ec
Accent principal	#00d4ff (cyan)
Succès (vert)	#00aa44
Erreur (rouge)	#ff4444
❓ FAQ
Pourquoi les questions sont en anglais ?
Parce que l'examen CompTIA Security+ est uniquement en anglais. Ce simulateur te prépare aux conditions réelles.

Pourquoi l'explication est en français ?
Pour que tu comprennes parfaitement tes erreurs sans barrière linguistique.

Puis-je modifier le nombre de questions ?
Oui ! Modifie la valeur 110 dans script.js (lignes concernées) et dans questions.js.

Comment ajouter mes propres questions ?
Ajoute un objet dans le tableau questionBank dans questions.js :

📝 Liste des acronymes importants (à connaître)
Acronyme	Signification
CIA	Confidentiality, Integrity, Availability
AAA	Authentication, Authorization, Accounting
MFA	Multi-Factor Authentication
SSO	Single Sign-On
SIEM	Security Information and Event Management
EDR	Endpoint Detection and Response
DLP	Data Loss Prevention
IPS/IDS	Intrusion Prevention/Detection System
WAF	Web Application Firewall
PKI	Public Key Infrastructure
TLS	Transport Layer Security
RTO/RPO	Recovery Time/Point Objective
SLA	Service Level Agreement
AUP	Acceptable Use Policy
BCP/DRP	Business Continuity/Disaster Recovery Plan
🤝 Contribution
Tu veux améliorer ce simulateur ? Suggestions bienvenues !

Fork le projet

Crée une branche (git checkout -b feature/amazing)

Commit tes changements

Push vers la branche

Ouvre une Pull Request

📜 Licence
MIT License - Utilisation libre pour l'apprentissage personnel et la formation.

🙏 Remerciements
CompTIA pour le référentiel SY0-701

GoMyCode pour la formation Cybersecurity Bootcamp

Tous les étudiants qui révisent pour la certification !

📞 Contact
Pour toute question ou suggestion : +221777940051

GitHub : [https://github.com/Poumars123]

Email : poumars123@gmail.com

Bonne chance pour ta certification ! 🎉


---

## 📁 Récapitulatif des 5 fichiers

| Fichier | Taille approximative | Rôle |
|:---|:---|:---|
| `index.html` | ~6 KB | Structure du site |
| `style.css` | ~8 KB | Design et animations |
| `questions.js` | ~35 KB | 110 questions + explications |
| `script.js` | ~12 KB | Logique examen |
| `README.md` | ~5 KB | Documentation |

---

## ✅ Vérification finale

Assure-toi d'avoir tous ces fichiers dans ton dossier :
quiz-security-plus/
├── index.html
├── style.css
├── questions.js
├── script.js
└── README.md


