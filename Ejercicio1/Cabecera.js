// Clase que representa la cabecera de una página
var CabeceraPagina = /** @class */ (function () {
    function CabeceraPagina() {
        this.titulo = '';
        this.color = '';
        this.fuente = '';
        this.alineacion = 'izquierda';
    }
    // Método para asignar título, color y fuente
    CabeceraPagina.prototype.setPropiedades = function (titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    };
    // Método para establecer la alineación del título
    CabeceraPagina.prototype.setAlineacion = function (alineacion) {
        this.alineacion = alineacion;
    };
    // Método para imprimir todas las propiedades
    CabeceraPagina.prototype.imprimirPropiedades = function () {
        console.log('Título:', this.titulo);
        console.log('Color:', this.color);
        console.log('Fuente:', this.fuente);
        console.log('Alineación:', this.alineacion);
    };
    return CabeceraPagina;
}());
var cabecera = new CabeceraPagina();
cabecera.setPropiedades('Mi Página', 'azul', 'Arial');
cabecera.setAlineacion('centrado');
cabecera.imprimirPropiedades();
