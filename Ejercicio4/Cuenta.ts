// Clase Cuenta que representa una cuenta bancaria
class Cuenta {
    // Encapsulamiento: atributos privados y públicos
    public nombre: string;
    private cantidad: number;
    public tipoCuenta: string;
    public numeroCuenta: string;

    // Constructor para inicializar datos
    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }

    // Método para depositar dinero
    public depositar(): void {
        if (this.cantidad < 5) {
            console.log("El valor a depositar debe ser mayor a $5.00");
        } else {
            console.log(`Se ha depositado correctamente $${this.cantidad.toFixed(2)}`);
        }
    }

    // Método para retirar dinero
    public retirar(valor: number): void {
        if (valor < 5) {
            console.log("El valor a retirar debe ser mayor a $5.00");
            return;
        }
        if (this.cantidad <= 0) {
            console.log("No hay saldo en la cuenta.");
            return;
        }
        if (valor > this.cantidad) {
            console.log("Fondos insuficientes.");
            return;
        }
        this.cantidad -= valor;
        console.log(`Has retirado $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}`);
    }

    // Método para mostrar datos básicos de la cuenta
    public mostrarDatos(): void {
        console.log("Nombre:", this.nombre);
        console.log("Tipo de cuenta:", this.tipoCuenta);
        console.log("Número de cuenta:", this.numeroCuenta);
    }

    // Getter para saldo
    public getSaldo(): number {
        return this.cantidad;
    }
}

// Clase hija para demostrar herencia y polimorfismo
class CuentaVIP extends Cuenta {
    private beneficios: string;

    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string, beneficios: string) {
        super(nombre, cantidad, tipoCuenta, numeroCuenta);
        this.beneficios = beneficios;
    }

    // Sobrescribimos mostrarDatos para incluir beneficios (polimorfismo)
    public mostrarDatos(): void {
        super.mostrarDatos();
        console.log("Beneficios:", this.beneficios);
    }
}

// Ejemplo de uso
const cuenta1 = new Cuenta("Carlos Martínez", 4, "Ahorro", "123456789");
cuenta1.depositar();
cuenta1.retirar(10);
cuenta1.mostrarDatos();
console.log("Saldo actual:", cuenta1.getSaldo());

console.log("---------------");

const cuenta2 = new CuentaVIP("María López", 100, "Corriente", "987654321", "Atención prioritaria y tarjetas premium");
cuenta2.depositar();
cuenta2.retirar(20);
cuenta2.mostrarDatos();
console.log("Saldo actual:", cuenta2.getSaldo());
