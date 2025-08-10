// Clase que representa la cabecera de una página
class CabeceraPagina {
	// Propiedades privadas (encapsulamiento)
	private titulo: string;
	private color: string;
	private fuente: string;
	private alineacion: 'izquierda' | 'centrado' | 'derecha';

	constructor() {
		this.titulo = '';
		this.color = '';
		this.fuente = '';
		this.alineacion = 'izquierda';
	}

	// Método para asignar título, color y fuente
	public setPropiedades(titulo: string, color: string, fuente: string): void {
		this.titulo = titulo;
		this.color = color;
		this.fuente = fuente;
	}

	// Método para establecer la alineación del título
	public setAlineacion(alineacion: 'izquierda' | 'centrado' | 'derecha'): void {
		this.alineacion = alineacion;
	}

	// Método para imprimir todas las propiedades
	public imprimirPropiedades(): void {
		console.log('Título:', this.titulo);
		console.log('Color:', this.color);
		console.log('Fuente:', this.fuente);
		console.log('Alineación:', this.alineacion);
	}
}


const cabecera = new CabeceraPagina();
cabecera.setPropiedades('Mi Página', 'azul', 'Arial');
cabecera.setAlineacion('centrado');
cabecera.imprimirPropiedades();
