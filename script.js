let userScore = 0;
let compScore = 0;
let userChoice;

let choices = ['rock','paper','scissors'];

const emojis = {
    'rock':  '👊' ,
    'paper' : '📝'   ,
    'scissors':  '✂️' 
}


function playgame(){
   let compChoice = choices[Math.floor(Math.random()*3)];
   let result ='';

    if(userChoice===compChoice){
        result = `It's a tie! 🤝`;
    }
    else if  ((userChoice==='rock' && compChoice ==='scissors')||
    (userChoice==='paper'&& compChoice==='rock')||
    (userChoice === 'scissors' && compChoice === 'paper')
     ){
        result = `You Win! 🎉 You chose ${emojis[userChoice]}  and Computer chose ${emojis[compChoice]}.`
        userScore++;
     }
     else{
        result =`Computer WIN 🤖! Computer chose ${emojis[compChoice]} and You chose ${emojis[userChoice]}`;
        compScore++;
     }
document.getElementById('result').innerHTML = result;
document.getElementById('score').innerHTML = `Score : Your score - ${userScore} & Computer score - ${compScore}`
}