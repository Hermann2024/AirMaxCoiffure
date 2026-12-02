# AirMax Coiffure

Application complète pour le salon **AirMax** (Porte des Postes, Lille) :
site client avec prise de rendez-vous + tableau de bord tablette pour le coiffeur.

## Démarrage

```bash
npm install
npm run dev
```

- Site client : [http://localhost:3000](http://localhost:3000)
- Réservation : [http://localhost:3000/reserver](http://localhost:3000/reserver)
- Tablette salon : [http://localhost:3000/tablette](http://localhost:3000/tablette)

## Accès tablette

Code PIN : **1207** (dérivé du numéro du salon)

## Infos salon

- **Propriétaire** : Pythagore
- **Tél.** : 07 58 91 12 07
- **Adresse** : 242 Rue des Postes, 59000 Lille (Porte des Postes)
- **Horaires** : Mar – Sam · 10h – 19h

Les rendez-vous sont stockés dans `data/appointments.json`. La tablette se rafraîchit automatiquement toutes les 5 secondes.
