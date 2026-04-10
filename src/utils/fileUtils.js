import fs from 'fs';
/**
 * lee y devuelve el contenido de un archivo como texto en 'utf-8'
 * @param {string} ruta relativa al directorio del proyecto
 * @return {string} el texto leído
 */
function leerArchivoComoString(ruta) {
    let texto = "";
    try{
        texto = fs.readFileSync(ruta, 'utf-8');
    }catch(error){
        texto = "Error: Ruta no encontrada";
    }
    return texto;
}

/**
 * escribe el texto en el archivo de la ruta, sólo si tal archivo existe. sino, lanza error.
 * @param {string} ruta relativa al directorio del proyecto
 * @param {string} texto 
 */
function escribirTextoEnArchivo(ruta, texto, shouldCreateIfNotExists) {
    try{
        if(shouldCreateIfNotExists) {
            fs.writeFileSync(ruta, texto)
            console.log("Archivo creado")
        } else {
            throw new Error("El archivo no existe")
        }
    }
    catch(error){
        console.error("Error:", error.message);
    }
}

// exportar ambas funciones
export { leerArchivoComoString, escribirTextoEnArchivo };