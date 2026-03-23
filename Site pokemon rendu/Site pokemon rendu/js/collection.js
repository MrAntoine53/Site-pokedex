const conteneurCollection = document.getElementById('collection-pokemon');  //charge le script au bon endroit

const memoireTexte = localStorage.getItem('pokedex_save');  //verrifie si il y a pokedex save dans le stockage du navigateur
const maCollection = memoireTexte ? JSON.parse(memoireTexte) : {};  //convertie l'enregistrement en json

fetch('./pokemon_data.json')    //charge la base de donné
    .then(response => response.json())  //ensuite convertie la reponse en json
    .then(pokedex => {  //nomer les donné pokedex
        const ids = Object.keys(pokedex);   //creer un tableau avec les nom des pokemon du point json [1, 2, 3, ...]
        let htmlCumule = "";    //permet l'optimisation du code en sauvgardant le code html a l'interieur
        let pokemonTrouve = false;  //on creer une balise qui sert a dire si un pokemon a été trouvé (par defaut en pas trouvé)
        ids.forEach(id => {
            if (maCollection[id] && maCollection[id] > 0) { //si un pokemon a été trouver dans le pokedex_save et qu'il est superieur a 0 alors
                pokemonTrouve = true;   //pokemon trouver vrai
                const pokemon = pokedex[id];    //id du pokemon qu'on recupère avec object.key
                const quantite = maCollection[id];  //la quantité de ce pokemon qu'on possède

//on ajoute a htmlcumul notre html                
                htmlCumule += ` 
                <div class="column is-one-quarter mt-4"
                        style="background-color: #eee; border-radius: 20px; margin-left: 1%; ">
                        <div class="card">
                            <div class="card-image">
                                <figure class="image is-4by3" style="background-color: rgb(180, 180, 180);">
                                    <img src="./ressources-sae105/img/96px/${id}.png" alt="image ${pokemon.identifier}"/>
                                </figure>
                            </div>
                                    <div class="content has-text-centered">
                                        <h1 class="title">${pokemon.identifier}</h1>
                                    </div>
                                    <div class="content has-text">
                                    <p>Possédé : <span id="pokemon-${id}" style="font-weight: bold;">${quantite}</span></p>
                                        <div class="buttons is-centered">
                                    <button class="button is-primary is-small btn-add" data-id="${id}">Ajouter</button>
                                    <button class="button is-danger is-small btn-remove" data-id="${id}">Supprimer</button>
                            </div>
                                    </div>
                                    
                                </div>
                                <div class="content">
                                    <div class="card">
                                        <footer class="card-footer is-small">
                                            <a href="details.html?id=${id}" class="card-footer-item">Voir plus</a>
                                        </footer>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        });
        if (pokemonTrouve === false) { //si on n'as trouver aucun pokemon 
            conteneurCollection.innerHTML = `<h2 class="title has-text-centered has-text-white mt-6">Votre collection est vide</h2>`;   //on affiche "Votre collection est vide"
        } else { //sinon
            conteneurCollection.innerHTML = htmlCumule; //on utilise notre htmlCumul pour générer l'info
            
            const boutonsAjouter = document.querySelectorAll('.btn-add');   //cherche tout les élément de la page avec la classe ".btn-add"
            
            boutonsAjouter.forEach(bouton => {  //pour tout ces boutons
                bouton.addEventListener('click', (event) => {   //si  il y a un clique
                    const idPokemon = event.target.getAttribute('data-id'); //chercher le quel a été clique a l'aide de "data-id" qui est unique pour chaque pokemon
                    maCollection[idPokemon]++;  //ajoute 1 de ce pokemon a la collection
                    localStorage.setItem('pokedex_save', JSON.stringify(maCollection)); //convertir la donné pour qu'elle puisse etre interpreté et modifie les donné
                    document.getElementById(`pokemon-${idPokemon}`).innerText = maCollection[idPokemon];    //modifier sur la page avec la nouvel valeur
                });
            });

            //la même chose mais en supprimant
            const boutonsSupprimer = document.querySelectorAll('.btn-remove');

            boutonsSupprimer.forEach(bouton => {
                bouton.addEventListener('click', (event) => {
                    const idPokemon = event.target.getAttribute('data-id');

                    if (maCollection[idPokemon] > 0) {
                        maCollection[idPokemon]--;
                        localStorage.setItem('pokedex_save', JSON.stringify(maCollection));
                        if (maCollection[idPokemon] === 0) {
                            window.location.reload();
                        } else {
                            document.getElementById(`pokemon-${idPokemon}`).innerText = maCollection[idPokemon];
                        }
                    }
                });
            });
        }
    });
