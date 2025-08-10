// Clase Calculadora que implementa operaciones básicas y avanzadas
class Calculadora {
	// Métodos para operaciones matemáticas
	public sumar(a: number, b: number): number {
		return a + b;
	}

	public restar(a: number, b: number): number {
		return a - b;
	}

	public multiplicar(a: number, b: number): number {
		return a * b;
	}

	public dividir(a: number, b: number): number {
		if (b === 0) {
			throw new Error('No se puede dividir por cero');
		}
		return a / b;
	}

	public potencia(base: number, exponente: number): number {
		return Math.pow(base, exponente);
	}

	public factorial(n: number): number {
		if (n < 0) {
			throw new Error('No existe el factorial de un número negativo');
		}
		if (n === 0 || n === 1) {
			return 1;
		}
		let resultado = 1;
		for (let i = 2; i <= n; i++) {
			resultado *= i;
		}
		return resultado;
	}
}

// Ejemplo de uso
const calc = new Calculadora();
console.log('Suma:', calc.sumar(5, 3));
console.log('Resta:', calc.restar(5, 3));
console.log('Multiplicación:', calc.multiplicar(5, 3));
console.log('División:', calc.dividir(5, 3));
console.log('Potencia:', calc.potencia(2, 3));
console.log('Factorial:', calc.factorial(5));
