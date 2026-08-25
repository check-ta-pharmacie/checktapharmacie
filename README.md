[https://check-ta-pharmacie.github.io/checktapharmacie/](lien vers le site)

### to do
- gestion des bots? pour l'instant honeypot + check du temps, ajouter cloudfare?
- ajouter N/A à délivrance dans questionnaire
- rajouter "il faut défiler vers la droite" sur questionnaire mobile pour trouver la pharmacie
- "trouver une pharma" dans la liste, mettre l'adresse à la ligne sinon cassé sur mobile


### pour visualiser en local
`python3 -m http.server 9000`

Ouvrir http://[::]:9000/

Pour accéder à l'inventaire, ouvrir http://[::]:9000/admin.html puis dans la Console du navigateur: `showAdmin()`
