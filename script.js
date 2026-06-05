//ecrire un script pour jouer a papier,cailloux ciseau avec l'utilisateur contre l'ordinateur

//premiere fonction
//role choix de l'utilisateur
//parametre rien
//return le choix fait par l'utilisateur

function choixJoueur3 (){
    let joueur3 = prompt("choisis entre papier,cailloux,ciseau");
    return joueur3
}


//deuxieme fonction
//role nombre choisis aleatoirement par l'ordi entre (0,1 et 2)
//parametre nbr pioche
//return nombre pioché

function nbrAleatoireOrdi3 (){
    let Ordi3 = Math.floor(Math.random()*3).toLocaleLowerCase
    return Ordi3
}


//troisieme fonction
//role comparez les choix fait par l'utilisateur et le nombre choisis aleatoirement entre (0,1 et 2)
//parametre le choixutili et le nombrepioche
//return le resultat de qui a gagné{
    
function Winner (choixJoueur3, nbraleatoireOrdi3){
    if(joueur3 === "ciseau" && Ordi3 === "papier"){
        alert("bravo joueur tu as gagné")
    } else if(joueur === "cailloux" && Ordi3 === "ciseau") {
        alert ("bravo joueur tu as gagné")
    } else if(joueur3 === "papier" && Ordi3 === "papier"){
        alert("personne ne gagne egalité")
    }
    
}
//quatrieme fonction
//role afficher les choix fait par l'utili et l'ordi
//parametre le xhoisutli et le nbr pioche
//return rien car elle affiche

function AfficheWinner (choixJoueur3, nbraleatoireOrdi3){
    choixJoueur3;
    nbrAleatoireOrdi3;
    let ordi3 = Winner(choixJoueur3, nbrAleatoireOrdi3)
}