let bouton = document.querySelector("button") // CODE HERE
let pMessage = document.querySelector("p")
let affiche = false;

/* Fonction : afficher ou désaffiche un message en ajoutant ou supprimant une class
param : 
return : {Booléen}
*/
function afficherMessage() {
    if(affiche == false){
        pMessage.classList.remove("hidden");
        affiche = true;
    }
    else{
        pMessage.classList.add("hidden");
        affiche = false;
    }
}

bouton.addEventListener("click", afficherMessage);
