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
// Clase abstracta Persona
var Persona = /** @class */ (function () {
    // Constructor para inicializar los atributos
    function Persona(nombre, apellido, direccion, telefono, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
    }
    // Método para verificar si es mayor de edad
    Persona.prototype.verificarMayorEdad = function () {
        if (this.edad >= 18) {
            console.log("".concat(this.nombre, " ").concat(this.apellido, " es mayor de edad."));
        }
        else {
            console.log("".concat(this.nombre, " ").concat(this.apellido, " es menor de edad."));
        }
    };
    // Método protegido para acceder a los datos desde las subclases
    Persona.prototype.obtenerDatosPersonales = function () {
        return "Nombre: ".concat(this.nombre, "\nApellido: ").concat(this.apellido, "\nDirecci\u00F3n: ").concat(this.direccion, "\nTel\u00E9fono: ").concat(this.telefono, "\nEdad: ").concat(this.edad);
    };
    return Persona;
}());
// Clase Empleado que hereda de Persona
var Empleado = /** @class */ (function (_super) {
    __extends(Empleado, _super);
    function Empleado(nombre, apellido, direccion, telefono, edad) {
        var _this = _super.call(this, nombre, apellido, direccion, telefono, edad) || this;
        _this.sueldo = 0; // Valor por defecto
        return _this;
    }
    // Método para cargar sueldo
    Empleado.prototype.cargarSueldo = function (sueldo) {
        if (sueldo >= 0) {
            this.sueldo = sueldo;
        }
        else {
            console.log("El sueldo no puede ser negativo.");
        }
    };
    // Método para imprimir sueldo
    Empleado.prototype.imprimirSueldo = function () {
        console.log("Sueldo: $".concat(this.sueldo.toFixed(2)));
    };
    // Implementación del método abstracto
    Empleado.prototype.mostrarDatos = function () {
        console.log(this.obtenerDatosPersonales());
    };
    return Empleado;
}(Persona));
// Crear un objeto de la clase Empleado
var empleado1 = new Empleado("Carlos", "Hernández", "San Salvador", "1234-5678", 25);
empleado1.cargarSueldo(1200);
empleado1.mostrarDatos();
empleado1.imprimirSueldo();
empleado1.verificarMayorEdad();
