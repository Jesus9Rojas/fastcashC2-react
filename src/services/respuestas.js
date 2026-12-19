// Lectura uniforme de las respuestas del backend.
// El backend escribe las claves en mayusculas o minusculas segun el endpoint:
//   errores de venta:   HTTP 400 {"Status":"ERROR","Mensaje":"..."}
//   anular venta:       HTTP 200 {"status":"OK"|"ERROR","mensaje":"..."}  (el error de negocio llega con 200)
//   otros errores:      HTTP 400 {"error":"..."} o el cuerpo por defecto de Spring {"message":"..."}

const leer = (datos, ...claves) => {
    if (!datos || typeof datos !== 'object') return undefined;
    for (const clave of claves) {
        const valor = datos[clave];
        if (valor !== undefined && valor !== null && String(valor).trim() !== '') return valor;
    }
    return undefined;
};

// Mensaje de una respuesta (exito o error), sin importar mayusculas.
export const mensajeDe = (datos) =>
    typeof datos === 'string' && datos.trim() !== ''
        ? datos
        : leer(datos, 'Mensaje', 'mensaje', 'error', 'Error', 'message');

// true si el cuerpo trae status/Status "ERROR" (aunque el HTTP sea 200).
export const esRespuestaError = (datos) =>
    String(leer(datos, 'status', 'Status') ?? '').trim().toUpperCase() === 'ERROR';

// Mensaje de un error de axios (respuesta del backend) o el texto por defecto.
export const mensajeDeError = (error, porDefecto) =>
    mensajeDe(error?.response?.data) || porDefecto;
