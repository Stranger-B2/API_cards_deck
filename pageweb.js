function redirection_regles(){
    window.location.href = 'pageregles.html';
}

function redirection_jouer(){
    window.location.href = 'pagejouer.html';
}

function redirection_menu(){
    window.location.href = 'pagemenu.html';
}

var deckData;
async function getDeck() {
    //const deckRequest = await fetch('https://zelda.fanapis.com/api/games?name=Spirit%20Track')
    const deckRequest = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle')
            
    console.log("deckRequest :", await deckRequest)
    deckData = await deckRequest.json()
    console.log("deckData :", await deckData)
}
async function shuffleDeck() {
    //const deckRequest = await fetch('https://zelda.fanapis.com/api/games?name=Spirit%20Track')
    const deckRequest = await fetch('https://deckofcardsapi.com/api/deck/'+deckData.deck_id+'/shuffle')
            
    console.log("deckRequest :", await deckRequest)
    deckData = await deckRequest.json()
    console.log("deckData :", await deckData)
}
async function getCard() { 
    document.getElementById("carte").disabled = true;
    if (deckData.remaining == 0)
        shuffleDeck();
    const cardRequest = await fetch('https://deckofcardsapi.com/api/deck/'+deckData.deck_id+'/draw/?count=1')
            
    console.log("cardRequest :", await cardRequest)
    const cardData = await cardRequest.json()
    console.log("cardData :", await cardData)

    document.getElementById('val').innerHTML = cardData.cards[0].value + " " + cardData.cards[0].suit
    document.getElementById('img').src = cardData.cards[0].image
    document.getElementById("carte").disabled = false;    
}
getDeck()