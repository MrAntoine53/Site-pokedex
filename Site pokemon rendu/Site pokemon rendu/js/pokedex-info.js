const conteneur = document.getElementById('liste-pokemon'); //on charle le code au bon endroit

fetch('./pokemon_data.json')    //on recupere le json
    .then(response => response.json())  //on convertie la reponse pour qu'elle soit exploitable
    .then(pokedex => {
        const ids = Object.keys(pokedex);   //creer un tableau avec les nom des pokemon du point json [1, 2, 3, ...]
        let htmlCumule = "";    //permet l'optimisation du code en sauvgardant le code html a l'interieur
        ids.forEach(id => {
            let pokemon = pokedex[id];  //on definie un variable pour recuperer les info de chaque pokemon
            //on ajoute a htmlcumul notre html  
            const carteHTML = `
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
                                        <h1 class="subtitle is-6">taille: ${pokemon.height /10}m </h1>
                                        <h1 class="subtitle is-6">poids: ${pokemon.weight /10}kg</h1>
                                        <h1 class="subtitle is-6">XP: ${pokemon.base_experience}</h1>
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
            htmlCumule += carteHTML;    //on ajoute notre html a htmlCumul
        });
        conteneur.innerHTML = htmlCumule;   //on actualise la page une seul fois plutot que de la reactualiser a chauqe pokemon
    });

    