var screen = document.querySelector(".screen");
var buttons = document.querySelectorAll("button");

let expression = "";
let history = [];

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        let value = btn.textContent.trim();

        // AC clear
        if(value === "AC"){
            expression = "";
            screen.textContent = "";
        }

        // Calculate
        else if(value === "="){
            try{
                let result = eval(expression);

                history.push(expression + " = " + result); // save history

                screen.textContent = result;
                expression = result;
            }
            catch{
                screen.textContent = "Error";
                expression = "";
            }
        }

        // Multiplication
        else if(value === "X"){
            expression += "*";
            screen.textContent += "X";
        }

        // History button (icon)
        else if(btn.querySelector("i")){
            if(history.length === 0){
                screen.textContent = "No History";
            }else{
                screen.textContent = history.join(" | ");
            }
        }

        // Other buttons
        else{
            expression += value;
            screen.textContent += value;
        }

    });

});