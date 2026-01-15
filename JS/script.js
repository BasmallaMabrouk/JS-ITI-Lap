const answer = document.getElementById("Answer");
const buttons = document.querySelectorAll(".btn");
let expression = "";

buttons.forEach(btn => {
    btn.onclick = function() {
        let value = this.value;

        if (value === "C") {
            expression = "";
            answer.value = "";
        } 
        else if (value === "=") {
            try {
                // eval calculates the string expression
                expression = eval(expression).toString();
                answer.value = expression;
            } catch (error) {
                answer.value = "Error";
                expression = "";
            }
        } 
        else {
            expression += value;
            answer.value = expression;
        }
    };
});