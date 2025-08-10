// Clase Calculadora que implementa operaciones básicas y avanzadas
var Calculadora = /** @class */ (function () {
    function Calculadora() {
    }
    // Métodos para operaciones matemáticas
    Calculadora.prototype.sumar = function (a, b) {
        return a + b;
    };
    Calculadora.prototype.restar = function (a, b) {
        return a - b;
    };
    Calculadora.prototype.multiplicar = function (a, b) {
        return a * b;
    };
    Calculadora.prototype.dividir = function (a, b) {
        if (b === 0) {
            throw new Error('No se puede dividir por cero');
        }
        return a / b;
    };
    Calculadora.prototype.potencia = function (base, exponente) {
        return Math.pow(base, exponente);
    };
    Calculadora.prototype.factorial = function (n) {
        if (n < 0) {
            throw new Error('No existe el factorial de un número negativo');
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        var resultado = 1;
        for (var i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    };
    return Calculadora;
}());
// Ejemplo de uso
var calc = new Calculadora();
console.log('Suma:', calc.sumar(5, 3));
console.log('Resta:', calc.restar(5, 3));
console.log('Multiplicación:', calc.multiplicar(5, 3));
console.log('División:', calc.dividir(5, 3));
console.log('Potencia:', calc.potencia(2, 3));
console.log('Factorial:', calc.factorial(5));
