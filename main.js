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
        case "×":
            return multiply(a, b);
            break;
        case "÷":
            return divide(a, b);
            break;
    }
}

/**/

let a = "";
let b = "";
let op = "";

let answer = 0;


let display = document.querySelector(".result"); /*value on the screen*/
let digits = document.querySelectorAll(".digitButton");

let operations = document.querySelectorAll(".opButton");
let equal = document.querySelector(".equalButton")
let point = document.querySelector(".pointButton");


/*FUNCTIONS */

function update(x) {
    let d = x.textContent;
    if (op == "") {
        a = a.concat(d);
        display.textContent = a;
    } else {
        b = b.concat(d);
        display.textContent = a+op+b;
    }
}


digits.forEach((x) => {
    x.addEventListener("click", () => update(x));
})

point.addEventListener("click", () => update(point));

operations.forEach((x) => {
    
    x.addEventListener("click", () => {
        if (op == "") {
            if (x.textContent == "-" && a == "") {
                a = "-";
                display.textContent = a;
            } else {
                op = x.textContent;
                display.textContent = display.textContent+op;
            }
        } else {
            if (b == "") {
                if (x.textContent == "-" && op != "+") {
                    b = "-";
                    display.textContent = a+op+b;
                } else {
                    op = x.textContent;
                    display.textContent = a+op;
                }
            }
            else {
                a = operate(parseFloat(a), parseFloat(b), op);
                answer = a;
                op = x.textContent;
                display.textContent = a+op;
                b = "";
            }
        }
    });
});

equal.addEventListener("click", () => {
    if (op != "") {
        a = operate(parseFloat(a), parseFloat(b), op);
        answer = a;
        display.textContent = a;
        b = "";
        op = "";
    }

});


/* Clear Button */

let clear = document.querySelector(".AC");

clear.addEventListener("click", () => {
    a = "";
    b = "";
    op = "";
    display.textContent = "0";
});

/* Delete Button */

let deleteBtn = document.querySelector(".DEL");

deleteBtn.addEventListener("click", () => {
    if (op == "") {
        if (a.length <= 1) {
            a = "";
            display.textContent = "0";
        } else {
            a = a.substring(0, a.length - 1);
            display.textContent = a;
        }
    } else {
        if (b == "") {
            op = "";
            display.textContent = a;
        } else {
            b = b.substring(0, b.length - 1);
            display.textContent = a+op+b;
        }
    }
});


/* Answer Button */

let ans = document.querySelector(".ans");

ans.addEventListener("click", () => {
    display.textContent = answer;
    a = answer;
    b = "";
    op = "";
});
