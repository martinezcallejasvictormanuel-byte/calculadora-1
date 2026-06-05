let pantalla = document.querySelector(".pantalla");
let botones = document.querySelectorAll("button");

// Funciones de las operaciones
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Error";
    }
    return a / b;
}

botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        let valor = boton.textContent;

        if (valor === "C") {
            pantalla.value = "";
        }

        else if (valor === "←") {
            pantalla.value = pantalla.value.slice(0, -1);
        }

        else if (valor === "=") {

            try {

                let operacion = pantalla.value;
                let operador = "";
                let partes = [];

                if (operacion.includes("+")) {
                    operador = "+";
                    partes = operacion.split("+");
                }
                else if (operacion.includes("-")) {
                    operador = "-";
                    partes = operacion.split("-");
                }
                else if (operacion.includes("*")) {
                    operador = "*";
                    partes = operacion.split("*");
                }
                else if (operacion.includes("/")) {
                    operador = "/";
                    partes = operacion.split("/");
                }

                let num1 = Number(partes[0]);
                let num2 = Number(partes[1]);

                if (operador === "+") {
                    pantalla.value = sumar(num1, num2);
                }
                else if (operador === "-") {
                    pantalla.value = restar(num1, num2);
                }
                else if (operador === "*") {
                    pantalla.value = multiplicar(num1, num2);
                }
                else if (operador === "/") {
                    pantalla.value = dividir(num1, num2);
                }

            } catch {
                pantalla.value = "Error";
            }
        }

        else {
            pantalla.value += valor;
        }

    });

});