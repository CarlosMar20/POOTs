var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Clase Cuenta que representa una cuenta bancaria
var Cuenta = /** @class */ (function () {
    // Constructor para inicializar datos
    function Cuenta(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    // Método para depositar dinero
    Cuenta.prototype.depositar = function () {
        if (this.cantidad < 5) {
            console.log("El valor a depositar debe ser mayor a $5.00");
        }
        else {
            console.log("Se ha depositado correctamente $".concat(this.cantidad.toFixed(2)));
        }
    };
    // Método para retirar dinero
    Cuenta.prototype.retirar = function (valor) {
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
        console.log("Has retirado $".concat(valor.toFixed(2), ". Saldo restante: $").concat(this.cantidad.toFixed(2)));
    };
    // Método para mostrar datos básicos de la cuenta
    Cuenta.prototype.mostrarDatos = function () {
        console.log("Nombre:", this.nombre);
        console.log("Tipo de cuenta:", this.tipoCuenta);
        console.log("Número de cuenta:", this.numeroCuenta);
    };
    // Getter para saldo
    Cuenta.prototype.getSaldo = function () {
        return this.cantidad;
    };
    return Cuenta;
}());
// Clase hija para demostrar herencia y polimorfismo
var CuentaVIP = /** @class */ (function (_super) {
    __extends(CuentaVIP, _super);
    function CuentaVIP(nombre, cantidad, tipoCuenta, numeroCuenta, beneficios) {
        var _this = _super.call(this, nombre, cantidad, tipoCuenta, numeroCuenta) || this;
        _this.beneficios = beneficios;
        return _this;
    }
    // Sobrescribimos mostrarDatos para incluir beneficios (polimorfismo)
    CuentaVIP.prototype.mostrarDatos = function () {
        _super.prototype.mostrarDatos.call(this);
        console.log("Beneficios:", this.beneficios);
    };
    return CuentaVIP;
}(Cuenta));
// Ejemplo de uso
var cuenta1 = new Cuenta("Carlos Martínez", 4, "Ahorro", "123456789");
cuenta1.depositar();
cuenta1.retirar(10);
cuenta1.mostrarDatos();
console.log("Saldo actual:", cuenta1.getSaldo());
console.log("---------------");
var cuenta2 = new CuentaVIP("María López", 100, "Corriente", "987654321", "Atención prioritaria y tarjetas premium");
cuenta2.depositar();
cuenta2.retirar(20);
cuenta2.mostrarDatos();
console.log("Saldo actual:", cuenta2.getSaldo());
