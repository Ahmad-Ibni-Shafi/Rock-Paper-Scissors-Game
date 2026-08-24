let userScore = 0
let compScore = 0
const choices = document.querySelectorAll(".choice")
const msgPara = document.getElementById("msg")
const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score")

const genCompChoice = ()=>{   //Invoking computer choice
    const options = ["rock", "paper", " scissor"]
    const randIdx = Math.floor(Math.random()*3)
    return options[randIdx]
}

const drawGame = () =>{   //Invoking Draw game function.
    console.log("Game was Draw.")
    msgPara.innerText = "Game was Draw. Play again."
    msgPara.style.backgroundColor = "#081b31"
}

const showWinner = (userWin, userChoice , comChoice) => {
    if (userWin){
        userScore++
        userScorePara.innerText = userScore
        console.log("You win!")
        msgPara.innerText = `You win! Your ${userChoice} beats ${comChoice}`
        msgPara.style.backgroundColor = "green"
    }
    else{
        compScore++
        compScorePara.innerText = compScore
        console.log("you lose")
        msgPara.innerText = `You lost. Your ${comChoice} beats ${userChoice}`
        msgPara.style.backgroundColor = "red"
    }
}

const playGame = (userChoice)=>{
    console.log("user choice = ",userChoice )
    //Generate computer choice
    const comChoice = genCompChoice()
    console.log("comp choice = ",comChoice)

    if (userChoice===comChoice){
        //Draw Game
        drawGame()
    }
    else{
        let userWin = true
        if(userChoice==="rock"){
            // compchoice-> scissor, paper
            userWin = comChoice === "paper" ? false : true
        }
        else if (userChoice == "paper"){
            // compchoice--> rock , scissor
            userWin = comChoice === "scissor" ? false : true
        }
        else{
            // compchoice--> rock , paper
            userWin =  comChoice === "rock" ? false : true
        }
        showWinner(userWin , userChoice , comChoice)
    }
}


choices.forEach((choice)=>{
    console.log(choice)
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        console.log("choice was clicked", userChoice)      
        playGame(userChoice)  
        
    })
})