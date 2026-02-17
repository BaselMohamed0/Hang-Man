let answerHeader = document.getElementById("answerHeader");
let keyboardButtons = document.getElementById("keyboardButtons");
let losingResult = document.getElementById("losingResult");
let gameOver = document.getElementById("gameOver");
let game = document.getElementById("game");
let hints = document.getElementById("hints")
let youWinButton = document.getElementById("youWinButton");
let gameOverResult = document.getElementById("gameOverResult");
let youWin= document.getElementById("youWin");
let youWinResult = document.getElementById("youWinResult");



//--------------------------------------------------------------------


const letters = ["Q" , "W" , "E" , "R" , "T" , "Y" , "U" , "I" , "O" , "P" , "A" , "S" , "D" , "F" ,
"G" , "H" , "J" , "K" , "L" , "Z" , "X" , "C" , "V" , "B" , "N" , "M"];

let y=0 ;

let answer = ["---- ", "---- ", "---- ", "---- ", "---- " ];
answerHeader.innerText = answer.join(" ");


//---------------------------SOLUTION words' function------------------------


function getRandomItem(array) {
    const randomNumber = Math.floor(Math.random() * array.length);
    return array[randomNumber];
    }

    const wordsArray = ["TIGER", "HORSE", "ZEBRA", "BISON", "KOALA", "SHEEP", "PANDA"];
    const randomSolution = getRandomItem(wordsArray);
    let solution = randomSolution.split("");
    console.log(solution);


//------------------ imgs for false answer ------------------------


const imgs=[];

for (let i=1 ; i<9 ; i++){
    const img= document.createElement("img");
    img.src= `/Hang-Man/images/pic${i}.png`;
    img.alt= `/pic${i}`;
    imgs.push(img);
}

// const img1= document.createElement("img");
//     img1.src = "/Hang-Man/images/pic1.png";
//     img1.alt = "pic1";

// const img2= document.createElement("img");
//     img2.src = "/Hang-Man/images/pic2.png";
//     img2.alt = "pic2";

// const img3= document.createElement("img");
//     img3.src = "/Hang-Man/images/pic3.png";
//     img3.alt = "pic3";

// const img4= document.createElement("img");
//     img4.src = "/Hang-Man/images/pic4.png";
//     img4.alt = "pic4";

// const img5= document.createElement("img");
//     img5.src = "/Hang-Man/images/pic5.png";
//     img5.alt = "pic5";
                    
// const img6= document.createElement("img");
//     img6.src = "/Hang-Man/images/pic6.png";
//     img6.alt = "pic6";
    
// const img7= document.createElement("img");
//     img7.src = "/Hang-Man/images/pic7.png";
//     img7.alt = "pic7";

// const img8= document.createElement("img");
//     img8.src = "/Hang-Man/images/pic8.png";
//     img8.alt = "pic8";


// const imgs = [img1 , img2, img3, img4, img5, img6, img7, img8];

let z=0;


//---------------------keyboard function----------------------------



for ( let i = 0 ; i < letters.length ; i++){
    let keyboardButton = document.createElement("button");
    keyboardButton.innerText = letters[i];
    keyboardButton.key = letters[i];
    keyboardButtons.appendChild(keyboardButton);
    keyboardButton.onclick = write ;  

     document.addEventListener('keydown', function(event) {
            console.log('Key pressed:', event.key);
            if (event.key === keyboardButton.innerText){
                keyboardButton.disabled= true;
            }
           
        });



    function write() {

        if (z < imgs.length-1){

            // --------------------- right word function -------------------------           
            
            if (solution.includes(keyboardButton.textContent) ){

                for (let i = 0 ; i<= solution.length ; i++){
                    if (keyboardButton.textContent == solution[i]){
                        answer[i]=solution[i];
                        answerHeader.innerText = answer.join(" ");
                        keyboardButton.disabled= true;
                    }
                }                                           
            }
            
            else  {
                losingResult.replaceChildren();
                losingResult.appendChild(imgs[z]);
                keyboardButton.disabled= true;
                z++;
            }

            //---------------------------Win function--------------------------------
            
            
            if ( answer.join(" ") == solution.join(" ") ){
        
                game.replaceChildren();
                losingResult.replaceChildren();

                youWin.innerHTML = "You Win";
                youWinResult.innerHTML = "The Answer is: " + solution.join("") + "<br>" + "good job";

                const winButton = document.createElement("button");
                winButton.innerText = "New Game";
                youWinButton.appendChild(winButton);            
                youWinButton.addEventListener("click", newGame);

                function newGame(){
                    window.location.reload();
                }
               
                const winImg= document.createElement("img"); 
                winImg.src = "/Hang-Man/images/Fireworks.png";
                winImg.alt = "win pic";
                losingResult.replaceChildren();
                losingResult.appendChild(winImg);
             
            }
        
        }  
    

        //--------------------------- Game Over Function ------------------------
        else {

          
            game.replaceChildren();
            
            gameOver.innerHTML = "Game Over";
            gameOverResult.innerHTML = "The Answer is : " + solution.join("") + "<br>" +" Bad Luck";


            const button1 = document.createElement("button");
            button1.innerText = "New Game";
            gameOverButton.appendChild(button1);            
            gameOverButton.addEventListener("click", newGame);
            
            function newGame(){
            window.location.reload();
            }

            losingResult.replaceChildren();
            losingResult.appendChild(imgs[7]);
        }
    }
}
// --------------------- hints Function ---------------------------
hints.onclick = hintFunction ;

function hintFunction(){
    if ( y < solution.length-1){
        if (answer.includes(solution[y])){
             y++; 
            }
        answer[y]=solution[y];
        answerHeader.innerText = answer.join(" ") ;
        y++;
    }
            
    else {
        hints.disabled= true ;
    }
}   


