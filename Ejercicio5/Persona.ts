// Clase abstracta Persona
abstract class Persona {
    // Encapsulamiento: propiedades privadas
    private nombre: string;
    private apellido: string;
    private direccion: string;
    private telefono: string;
    private edad: number;

    // Constructor para inicializar los atributos
    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
    }

    // Método para verificar si es mayor de edad
    public verificarMayorEdad(): void {
        if (this.edad >= 18) {
            console.log(`${this.nombre} ${this.apellido} es mayor de edad.`);
        } else {
            console.log(`${this.nombre} ${this.apellido} es menor de edad.`);
        }
    }

    // Método protegido para acceder a los datos desde las subclases
    protected obtenerDatosPersonales(): string {
        return `Nombre: ${this.nombre}
Apellido: ${this.apellido}
Dirección: ${this.direccion}
Teléfono: ${this.telefono}
Edad: ${this.edad}`;
    }

    // Método abstracto (debe implementarse en las subclases)
    public abstract mostrarDatos(): void;
}

// Clase Empleado que hereda de Persona
class Empleado extends Persona {
    private sueldo: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
        super(nombre, apellido, direccion, telefono, edad);
        this.sueldo = 0; // Valor por defecto
    }

    // Método para cargar sueldo
    public cargarSueldo(sueldo: number): void {
        if (sueldo >= 0) {
            this.sueldo = sueldo;
        } else {
            console.log("El sueldo no puede ser negativo.");
        }
    }

    // Método para imprimir sueldo
    public imprimirSueldo(): void {
        console.log(`Sueldo: $${this.sueldo.toFixed(2)}`);
    }

    // Implementación del método abstracto
    public mostrarDatos(): void {
        console.log(this.obtenerDatosPersonales());
    }
}

// Crear un objeto de la clase Empleado
const empleado1 = new Empleado(
    "Carlos",
    "Hernández",
    "San Salvador",
    "1234-5678",
    25
);


empleado1.cargarSueldo(1200);
empleado1.mostrarDatos();
empleado1.imprimirSueldo();
empleado1.verificarMayorEdad();
