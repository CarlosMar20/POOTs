
/**
 * Clase Cancion que representa una canción con título, género y autor.
 * Demuestra encapsulamiento y abstracción.
 */
class Cancion {
    /**
     * Título de la canción (público)
     */
    public titulo: string;

    /**
     * Género musical de la canción (público)
     */
    public genero: string;

    /**
     * Autor de la canción (privado, solo accesible mediante métodos)
     */
    private autor: string;

    /**
     * Constructor que inicializa el título y género de la canción.
     * El autor se inicializa vacío y se asigna posteriormente.
     * @param titulo Título de la canción
     * @param genero Género musical
     */
    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = ""; // El autor se asigna con el setter
    }

    /**
     * Devuelve el autor de la canción.
     * @returns Autor de la canción
     */
    public getAutor(): string {
        return this.autor;
    }

    /**
     * Asigna el autor de la canción.
     * @param autor Nombre del autor
     */
    public setAutor(autor: string): void {
        this.autor = autor;
    }

    /**
     * Muestra los datos de la canción en consola.
     * Si el autor no ha sido asignado, lo indica.
     */
    public mostrarDatos(): void {
        console.log("Título:", this.titulo);
        console.log("Género:", this.genero);
        console.log("Autor:", this.autor || "No asignado");
    }
}

/**
 * Clase hija que extiende Cancion para agregar duración.
 * Demuestra herencia y polimorfismo.
 */
class CancionExtendida extends Cancion {
    /**
     * Duración de la canción en segundos (privado)
     */
    private duracion: number;

    /**
     * Constructor que inicializa título, género y duración.
     * @param titulo Título de la canción
     * @param genero Género musical
     * @param duracion Duración en segundos
     */
    constructor(titulo: string, genero: string, duracion: number) {
        super(titulo, genero); // Llama al constructor de la clase base
        this.duracion = duracion;
    }

    /**
     * Sobrescribe el método mostrarDatos para incluir la duración.
     * Llama al método de la clase base y añade la duración.
     */
    public mostrarDatos(): void {
        super.mostrarDatos();
        console.log("Duración:", this.duracion, "segundos");
    }
}

// Ejemplo de uso de las clases

// Instancia de Cancion
const cancion1 = new Cancion("Don't Cry", "Rock");
cancion1.setAutor("Guns N' Roses");
cancion1.mostrarDatos();

console.log("---------------");

// Instancia de CancionExtendida
const cancion2 = new CancionExtendida("All Eyez On Me", "Rap", 304);
cancion2.setAutor("2Pac");
cancion2.mostrarDatos();
