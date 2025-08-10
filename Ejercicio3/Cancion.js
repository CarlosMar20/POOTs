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
/**
 * Clase Cancion que representa una canción con título, género y autor.
 * Demuestra encapsulamiento y abstracción.
 */
var Cancion = /** @class */ (function () {
    /**
     * Constructor que inicializa el título y género de la canción.
     * El autor se inicializa vacío y se asigna posteriormente.
     * @param titulo Título de la canción
     * @param genero Género musical
     */
    function Cancion(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = ""; // El autor se asigna con el setter
    }
    /**
     * Devuelve el autor de la canción.
     * @returns Autor de la canción
     */
    Cancion.prototype.getAutor = function () {
        return this.autor;
    };
    /**
     * Asigna el autor de la canción.
     * @param autor Nombre del autor
     */
    Cancion.prototype.setAutor = function (autor) {
        this.autor = autor;
    };
    /**
     * Muestra los datos de la canción en consola.
     * Si el autor no ha sido asignado, lo indica.
     */
    Cancion.prototype.mostrarDatos = function () {
        console.log("Título:", this.titulo);
        console.log("Género:", this.genero);
        console.log("Autor:", this.autor || "No asignado");
    };
    return Cancion;
}());
/**
 * Clase hija que extiende Cancion para agregar duración.
 * Demuestra herencia y polimorfismo.
 */
var CancionExtendida = /** @class */ (function (_super) {
    __extends(CancionExtendida, _super);
    /**
     * Constructor que inicializa título, género y duración.
     * @param titulo Título de la canción
     * @param genero Género musical
     * @param duracion Duración en segundos
     */
    function CancionExtendida(titulo, genero, duracion) {
        var _this = _super.call(this, titulo, genero) || this; // Llama al constructor de la clase base
        _this.duracion = duracion;
        return _this;
    }
    /**
     * Sobrescribe el método mostrarDatos para incluir la duración.
     * Llama al método de la clase base y añade la duración.
     */
    CancionExtendida.prototype.mostrarDatos = function () {
        _super.prototype.mostrarDatos.call(this);
        console.log("Duración:", this.duracion, "segundos");
    };
    return CancionExtendida;
}(Cancion));
// Ejemplo de uso de las clases
// Instancia de Cancion
var cancion1 = new Cancion("Don't Cry", "Rock");
cancion1.setAutor("Guns N' Roses");
cancion1.mostrarDatos();
console.log("---------------");
// Instancia de CancionExtendida
var cancion2 = new CancionExtendida("All Eyez On Me", "Rap", 304);
cancion2.setAutor("2Pac");
cancion2.mostrarDatos();
