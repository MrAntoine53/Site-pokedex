const conteneur = document.getElementById('detail-pokemon');    //charger le script au bon endroit
const id = new URLSearchParams(window.location.search).get('id');   //recuperer l'url pour avoir "id" du pokemon qui doit etre affiché
console.log(id);    //afficher "id" dans la console

fetch('./pokemon_data.json')    //charge le dossier json
    .then(response => response.json())  //modifie le json pour qu'il puisse etre interpreté
    .then(pokedex => { 
        const pokemon = pokedex[id];    //def une constante pour recuperer "id" du pokemon
        let generation = "";    //def un variable vide pour dire la génération
        if(id < 152){   //si "id" est plus petit que 152 
            generation = "il appartient à la première génération";  //alors le pokemon est de la premiere génération
        } else {
            generation = "il appartient à la deuxième génération";  //sinon il est de la deuxieme
        }

        const memoireTexte = localStorage.getItem('pokedex_save');  //on cherche un dossier pokedex_save dans la mémoire
        
        let maCollection;   //on initialise la variable

        if (memoireTexte === null) {    //si il n'y a rien 
            maCollection = {};  //on créer la sauvgarde
        } else {
            maCollection = JSON.parse(memoireTexte);    //transforme ce qu'il y a dans la memoir en donné utilisable
        }

        let compteur = maCollection[id] || 0;   //si "id" apartien a la collection on l'ajoute au compteur par defaut elle est a 0

//on ecrit le code html ici on a pas besoin de l'optimiser car il n'y a aps a charger plusieurs pokemon
        conteneur.innerHTML = `
        <div class="columns is-vcentered">
                <div class="column is-half has-text-centered">
                    <figure class="image is-square" style="background-color: #eee; border-radius: 20px; max-width: 400px; margin: auto;">
                        <img src="./ressources-sae105/img/full/${id}.png" alt="${pokemon.identifier}" style="width: 100%;">
                    </figure>
                </div>
                <div class="column is-half has-text-white">
                    <h1 class="title is-1 has-text-white" style="text-transform: capitalize;">${pokemon.identifier}</h1>
                    
                    <div class="tags are-medium mt-4">
                        <span class="tag is-info is-light is-large">Taille: ${pokemon.height / 10} m</span>
                        <span class="tag is-info is-light is-large">Poids: ${pokemon.weight / 10} kg</span>
                        <span class="tag is-warning is-large">XP Base: ${pokemon.base_experience}</span>
                    </div>

                    <div class="box has-background-dark has-text-light mt-5">
                        <p>${pokemon.identifier} est le Pokémon numéro ${id}, ${generation}.</p>
                        <p>Il mesure ${pokemon.height / 10} m et pèse ${pokemon.weight / 10} Kg.</p>
                        <p>Si vous parvenez à vaincre ce Pokémon en combat, il rapportera une expérience de base de ${pokemon.base_experience}XP à votre équipe.</p>
                    </div>
                    <div class="tags are-medium mt-4">
                        <p>Vous avez <span id="nbr-exemplaires">${compteur}</span> exemplaire(s) de ce pokemon à votre collection</p>
                        
                        <button id="btn-add" class="button is-primary is-dark">Ajouter</button>
                        <button id="btn-remove" class="button is-danger is-dark" style="margin-left: 2%">Supprimer</button>
                        
                        <p style="color: #525252">Cliquer sur les boutons pour ajouter/supprimer de votre collection</p>
                    </div>
                </div>
            </div>
        `;

        //on regarde les action qui se passe sur la page
        const btnAjouter = document.getElementById('btn-add');
        const btnSupprimer = document.getElementById('btn-remove');
        const affichageCompteur = document.getElementById('nbr-exemplaires');

        btnAjouter.addEventListener('click', () => {    //si le bouton add estt cliqué
            compteur++;                                 //on ajoute 1 au compteur
            affichageCompteur.innerText = compteur;     //on actualise pour que le nombre change sur la page
            maCollection[id] = compteur;                //on modifie dans la collection
            localStorage.setItem('pokedex_save', JSON.stringify(maCollection)); //on sauvgarde pour que la donné se recharge la prochaine fois
        });

        //meme chose mais pour supprimer
        btnSupprimer.addEventListener('click', () => {
            if(compteur > 0) {
                compteur--;
                affichageCompteur.innerText = compteur;
                maCollection[id] = compteur;
                localStorage.setItem('pokedex_save', JSON.stringify(maCollection));
            }
        });
    });