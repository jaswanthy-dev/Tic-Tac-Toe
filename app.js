let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn =document.querySelector("#new-btn");
let msgcontainer =document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; //playerX , playerO
let count=0;
const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


const resetGame =()=>{
    turnO=true;
    count=0;
    enableBoxes();
    msgcontainer.classList.add("hide");
}


boxes.forEach((box) => {
   box.addEventListener("click",()=>{
    
     if(turnO){
      box.innerText= "O";
      box.style.color = "#C46A50";
      turnO=false;
     }
     else{
        box.innerText= "X";
        box.style.color = "#52675B";
        turnO=true;
     }
     box.disabled = true;
     count++;
     let iswinner=checkWinner();
     if(count== 9 && !iswinner){
        gameDraw();
     }

    



   });
      
});

const gameDraw =() =>{
    msg.innerText=`Game was a Draw.`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
}



const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}



const showWinner = (winner) =>{
    msg.innerText=`Congratulations,Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};






const checkWinner=()=>{
    for(let pattern of winPattern){
     let pos1val=boxes[pattern[0]].innerText;
     let pos2val=boxes[pattern[1]].innerText;
     let pos3val=boxes[pattern[2]].innerText;
     if(pos1val !="" && pos2val !="" && pos3val !=""){
        if(pos1val === pos2val && pos2val === pos3val){
            
            showWinner(pos1val);
            return true;
        }
     }
    }
};


newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);