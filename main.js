/*OPERATIONS FUNCTIONS*/

function add(a, b) {
    return a + b;
}

function substract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b == 0) {
        return "Error";
    }
    return a / b;
}

function operate(a, b, op) {
    switch (op) {
        case "+":
            return add(a, b);
            break;
        case "-":
            return substract(a, b);
            break;
        case "*":
            return multiply(a, b);
            break;
        case "/":
            return divide(a, b);
            break;
    }
}

/**/

let a = "";
let b = "";
let op = "";


let display = document.querySelector(".result");
let digits = document.querySelectorAll(".digitButton");

let operations = document.querySelectorAll(".opButton");
let equal = document.querySelector(".equalButton")


/*FUNCTIONS */

function update(x) {
    let d = x.textContent;
    if (op == "") {
        a = a.concat(d);
        display.textContent = a;
    } else {
        b = b.concat(d);
        display.textContent = b;
    }
}





digits.forEach((x) => {
    x.addEventListener("click", () => update(x));
})

operations.forEach((x) => {
    x.addEventListener("click", () => op = x.textContent);
})

equal.addEventListener("click", () => {
    if (op != "") {
        a = operate(parseInt(a, 10), parseInt(b, 10), op);
        display.textContent = a;
        b = "";
        op = "";
    }

});



