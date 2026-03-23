const conteneur = document.getElementById('box2');    //charger le script au bon endroit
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
        <div class="box">
        <div data-theme="dark">
  <h1 class="title">Mon profil</h1>

  <p class="subtitle">
    vous pouvez modifier votre profil ici. Si vous n'etes pas connecté vous pouvez le faire en cliquant <a href="./connection.html">sur ce lien</a>
  </p>

  <div class="message is-success">
    <div class="message-body">
      Changes successfully saved
    </div>
  </div>

  <div class="field">
    <p>Votre Nom</p>
    <input class="input" type="text" placeholder="Grégoire">
  </div>
  <div class="field">
    <p>Votre mail</p>
    <input class="input" type="text" placeholder="Alexandre@gmail.com">
  </div>
  <div class="field">
    <p>Votre mot de passe</p>
    <input class="input" type="text" placeholder="mot de passe très sécuriserg">
  </div>

  <div class="buttons">
    <a class="button is-link is-soft">Save Changes</a>
    <a class="button is-danger is-soft">Cancel</a>
  </div>
  </div>
</div>
<button id="btn-reset" class="button is-warning is-dark">Réinitialiser la collection</button>
<a href="index.html" class="button is-danger is-dark" style="margin-left: 2%;">Se déconnecter</a>
                </div>
            </div>
        </div>
        </div>
        `;

        //on regarde les action qui se passe sur la page
        const btnreset = document.getElementById('btn-reset');

        btnreset.addEventListener('click', () => {    //si le bouton reset est cliqué
            localStorage.clear();                      //reset la collection
            compteur = 0;       
            mettreAJourEcran();
        });

    });