'use strict';
const player0el=document.querySelector('.player--0');
const player1el=document.querySelector('.player--1');
const score0el=document.getElementById('score--0');
const score1el=document.getElementById('score--1');
const current0el=document.getElementById('current--0');
const current1el=document.getElementById('current--1');
const diceEl=document.querySelector('.dice');
const btnNew=document.querySelector('.btn--new');
const btnRoll=document.querySelector('.btn--roll');
const btnHold=document.querySelector('.btn--hold');

//set the score values to 0
score0el.textContent=0;
score1el.textContent=0;
diceEl.classList.add('hidden');

let scores=[0,0];
let currentscore=0;
let activeplayer=0;
let playing=true;

const switchplayer=function(){
    document.getElementById(`current--${activeplayer}`).textContent = 0;
    currentscore = 0;
    activeplayer = activeplayer === 0 ? 1 : 0;
    player0el.classList.toggle('player--active');
    player1el.classList.toggle('player--active');
}

btnRoll.addEventListener('click',function(){
    if(playing){
    //1. Generating random dice
    const dice=Math.trunc(Math.random()*6)+1;

    //2. Display the random dice
    diceEl.classList.remove('hidden');
    diceEl.src=`dice-${dice}.png`;

    //3. Check if dice rolled is 1
    if (dice !== 1){ 
    //Add dice to current score
    currentscore+=dice;
    document.getElementById(`current--${activeplayer}`).textContent=currentscore;
    }
    else{
    //switch to the next player
    switchplayer();
    }
}
})

btnHold.addEventListener('click',function(){
    if(playing){
    //1.Add current score to active players score
     scores[activeplayer]+=currentscore;
     document.getElementById(`score--${activeplayer}`).textContent=scores[activeplayer];

     if (scores[activeplayer]>=100){
       //2. Check if player's score is >=100.
    //Finish game 
    playing=false;
    diceEl.classList.add('hidden');
    document.querySelector(`.player--${activeplayer}`).classList.add('player--winner');
    document.querySelector(`.player--${activeplayer}`).classList.remove('player--active');

     }
     else{
    //Else switch to the next player
    switchplayer();    
     }
    }
})

btnNew.addEventListener('click',function(){
    playing=true;
    currentscore,activeplayer=0;
    scores=[0,0];
     
    for(let i=0;i<1;i++){
        document.getElementById(`score--${i}`).textContent=0;
        document.getElementById(`current--${i}`).textContent=0;
        document.querySelector(`.player--${i}`).classList.remove('player--winner');

    }
})




