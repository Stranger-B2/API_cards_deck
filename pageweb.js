
//contient le deck
var deckData;

//redirige vers la page règle
function redirection_regles(){
    window.location.href = 'pageregles.html';
}

//redirige vers la page jouer
function redirection_jouer(){
    window.location.href = 'pagejouer.html';
}

//redirige vers la page menu
function redirection_menu(){
    window.location.href = 'pagemenu.html';
}

//récupère un deck de 52 cartes, ce deck est réutiliser pour toute les fonctions de la pages, si il n'a plus de cartes, il mélanger et non suprimé
async function getDeck() {
    const deckRequest = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle');
        
    console.log("deckRequest :", await deckRequest);
    deckData = await deckRequest.json();
    console.log("deckData :", await deckData);
}
//mélange le deck avec toute les cartes tirées, les cartes ont un ordre aléatoire
async function shuffleDeck() {
    const deckRequest = await fetch('https://deckofcardsapi.com/api/deck/'+deckData.deck_id+'/shuffle');
    
    console.log("deckRequest :", await deckRequest);
    deckData = await deckRequest.json();
    console.log("deckData :", await deckData);
}
//créer une balise li contenant tout les éléments nécéssaire à la représentation d'une carte
async function ulSpace(nameElem) {
    const ul = document.getElementById(nameElem);
    const li = document.createElement("li");
    const indice = ul.querySelectorAll('li').length+1;
    li.id = nameElem+"li"+indice;
    li.classList.add('cardDisplay');
    const h2 = document.createElement("h2");
    h2.id = nameElem+"h2"+indice;
    const img = document.createElement("img");
    img.id = nameElem+"img"+indice;
    ul.appendChild(li);
    li.appendChild(h2);
    li.appendChild(img);
}
//vide une balise ul de tout ses éléments et réinitialise le score à 0
async function EmptyHand(nameElem) {
    const ul = document.getElementById(nameElem);
    var indice = ul.querySelectorAll('li').length;
    for(;indice > 0 ;indice--){
        document.getElementById(nameElem+"li"+indice).remove();
    }
    Score(nameElem)
}
//affiche le score de l'e,nsemble des carte d'une balise ul en suivant les règles du blackJack
function Score(nameElem) {
    var aces = 0;
    var score = 0;
    for(var i = document.getElementById(nameElem).querySelectorAll('li').length; i >0; i--){
        switch(document.getElementById(nameElem+"h2"+i).textContent[0]+document.getElementById(nameElem+"h2"+i).textContent[1]){
            case 'AC':
                aces += 1;
                break;
            case '2 ':
                score += 2;
                break;
            case '3 ':
                score += 3;
                break;
            case '4 ':
                score += 4;
                break;
            case '5 ':
                score += 5;
                break;
            case '6 ':
                score += 6;
                break;
            case '7 ':
                score += 7;
                break;
            case '8 ':
                score += 8;
                break;
            case '9 ':
                score += 9;
                break;
            default:
                score += 10;
                break;
        }
    }
    for (;aces >0;aces--){
        if((score +aces-1+11) >21){
            score += aces;
            aces = 0;
        }else{
            score += 11;
        }
    }
    if (score > 31){
        location.reload()
    }
    var val;
    if(nameElem == 'hand')
        val = "Main du joueur"+" = " + score
    
    if(nameElem == 'house')
        val = "Main du croupier"+" = " + score
    document.getElementById(nameElem+'Value').textContent = val;
    return score;
}
//bloque les boutonspour continuer une partie de blackJack, et affiche un conseil sur les actions possible du joueur
function BlockGame(state){
    document.getElementById("Draw").disabled = state;    
    document.getElementById("Stay").disabled = state;    
    if(state){
        document.getElementById("val").textContent = "pour commencer une nouvelle partie appuyer sur le bouton jouer";
    }else{
        document.getElementById("val").textContent = "piocher une carte avec le bouton";
    }
}
//commence une partie de blackJack
async function replay(){
    EmptyHand('hand');
    EmptyHand('house');
    await shuffleDeck();
    BlockGame(false);
    document.getElementById('resultat').textContent = "";
    await getCard('hand');
    await getCard('hand');
    await getCard('house');
    if (Score('hand') == 21){
        document.getElementById('resultat').textContent = "BlackJack";
        BlockGame(true);
    }
}
//affiche qui est le gagnant d'une partie de blackJack
function result(player, house) {
    const pHand = Score(player);
    const hHand = Score(house);
    document.getElementById('resultat').textContent = "failed";
    if (pHand > 21){
        if (hHand >21){
            document.getElementById('resultat').textContent = "Tout le monde à perdu";
        }else{
            document.getElementById('resultat').textContent = "Vous avez perdu";
        }
        return;
    }
    if (pHand > hHand || hHand >21){
        document.getElementById('resultat').textContent = "Vous avez gagnez";
        return;
    }
    if(pHand == hHand){
        document.getElementById('resultat').textContent = "Égalité";
        return;
    }
    document.getElementById('resultat').textContent = "Vous avez perdu";
}
//fait jouer le croupier et empêche le joueur de continuer à jouer
async function endTurn() {
    BlockGame(true);
    await getCard('house');
    if(Score('house')==21){
        document.getElementById('resultat').textContent = "BlackJack pour le croupier, Vous avez perdu";
        return;
    }
    for(var i = 0; (Score('house') < 17) && (i < 10);i++){
        await getCard('house');
    }
    result('hand','house');
} 
//pioche une carte et la met dans un ul
async function getCard(nameElem) { 
    const cardRequest = await fetch('https://deckofcardsapi.com/api/deck/'+deckData.deck_id+'/draw/?count=1');
    console.log("cardRequest :", await cardRequest);
    const cardData = await cardRequest.json();
    console.log("cardData :", await cardData);
    ulSpace(nameElem)
    const indice = document.getElementById(nameElem).querySelectorAll('li').length;
    document.getElementById(nameElem + 'h2' + indice).textContent = cardData.cards[0].value + " " + cardData.cards[0].suit;
    document.getElementById(nameElem + 'img' + indice).src =        cardData.cards[0].image;
    document.getElementById(nameElem + 'img' + indice).alt =        cardData.cards[0].value + " " + cardData.cards[0].suit;
    var score = Score(nameElem);
    if (cardData.remaining == 0){
        await shuffleDeck();
    }
    if(nameElem == 'hand' && score > 21)
        endTurn();
}
//pioche une carte
async function getOneCard() {
    const cardRequest = await fetch('https://deckofcardsapi.com/api/deck/'+deckData.deck_id+'/draw/?count=1');
    console.log("cardRequest :", await cardRequest);
    const cardData = await cardRequest.json();
    console.log("cardData :", await cardData);
    document.getElementById('val').textContent= cardData.cards[0].value + " " + cardData.cards[0].suit;
    document.getElementById('img').src =        cardData.cards[0].image;
    document.getElementById('img').alt =        cardData.cards[0].value + " " + cardData.cards[0].suit;
    console.log(cardData.remaining);
    if (cardData.remaining == 0){
        shuffleDeck();
    }
}//initialise le deck
getDeck();