let userScr = 0;
let compScr = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScrPara = document.querySelector("#user-score");
const compScrPara = document.querySelector("#computer-score");

const generateCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const rndIdx = Math.floor(Math.random() * 3);
    return options[rndIdx];
    //rock paper scissor ----> random generate anyone
}

const showWinner = (userWin, choiceId, compChoice) => {
    if (userWin) {
        userScr++;
        userScrPara.innerText = userScr;
        console.log("u win");
        msg.innerText = `U win!  Your ${choiceId} beats ${compChoice}`;
    }
    else {
        compScr++;
        compScrPara.innerText = compScr;
        msg.innerText = `U lost ! ${compChoice} beats Your ${choiceId}`;
    }
}

const draw = () => {
    msg.innerText = "Game Draw play again";
};

const playGame = (choiceId) => {
    console.log("userchoice = ", choiceId);
    //generate the computer choice--->modular pg
    const compChoice = generateCompChoice();
    console.log("computer schoice = ", compChoice);
    if (choiceId === compChoice) {
        //draw game
        draw();
    }
    else {
        let userWin = true;
        if (choiceId === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (choiceId === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, choiceId, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const choiceId = choice.getAttribute("id");
        console.log("choice was clicked", choiceId);
        playGame(choiceId);
    });
});