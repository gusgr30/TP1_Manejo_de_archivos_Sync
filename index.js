import { leerArchivoComoString, escribirTextoEnArchivo } from "./src/utils/fileUtils.js"
import { transformarStringEnArrayDeNumeros, transformarArrayDeNumerosAUnSoloString } from "./src/utils/transformUtils.js"
import { combinarDosArrays, combinarNArrays } from "./src/apareo.js"

// leo los 4 archivos a memoria
let file1 = leerArchivoComoString('./in/10NumerosOrdenadosEntre1y50(setA).in')
let file2 = leerArchivoComoString('./in/10NumerosOrdenadosEntre1y50(setB).in')
let file3 = leerArchivoComoString('./in/imparesOrdenadosEntre1y999.in')
let file4 = leerArchivoComoString('./in/paresOrdenadosEntre2y1000.in')

// // // preparo los 4 arrays a partir de los archivo leidos
let arr1 = transformarStringEnArrayDeNumeros(file1, ',')
let arr2 = transformarStringEnArrayDeNumeros(file2, ',')
let arr3 = transformarStringEnArrayDeNumeros(file3, ',')
let arr4 = transformarStringEnArrayDeNumeros(file4, ',')

// // combino los primeros dos arrays
let arrCombinado1 = combinarDosArrays(arr1, arr2)

// // combino los cuatro arrays
let arrCombinado2 = combinarNArrays([arr1, arr2, arr3, arr4])

// // transformo el array combinado a un string
let stringCombinado1 = transformarArrayDeNumerosAUnSoloString(arrCombinado1, '|')
let stringCombinado2 = transformarArrayDeNumerosAUnSoloString(arrCombinado2, '|')

// escribo los resultados en archivos de salida
escribirTextoEnArchivo('./out/resultadoCombinado1.out', stringCombinado1, true)
escribirTextoEnArchivo('./out/resultadoCombinado2.out', stringCombinado2, false)
escribirTextoEnArchivo('./out/resultadoCombinado2.out', stringCombinado2, true)