/**
 * toma dos arrays de números ordenados y en forma eficiente los combina en uno solo, aún ordenado
 * @param {number[]} arrA un array de números ordenados
 * @param {number[]} arrB otro array de números ordenados
 * @returns {number[]} un nuevo array de números ordenados
 */
function combinarDosArrays(arrA, arrB) {
    let arrAFiltrado = [];
    arrA.forEach(numero => {
        if(!arrB.includes(numero)) arrAFiltrado.push(numero)
    })
    let arrayCombinado = arrAFiltrado.concat(arrB)
    arrayCombinado.sort((a, b) => a - b)
    return arrayCombinado;
}

/**
 * toma un array de muchos arrays de números ordenados y los combina en uno solo, aún ordenado
 * @param {number[][]} arrs el array de arrays de números que quiero combinar
 * @returns {number[]} el nuevo array de números ordenados
 */
function combinarNArrays(arrs) {
    let arrayCombinado = []
    arrs.forEach(arr => {
        arr.forEach(numero => {
            for(let i = 0; i < arrs.length; i++){
                if(arrs[i].includes(numero) && !arrayCombinado.includes(numero)){
                    arrayCombinado.push(numero)
                } 
            }
        })
    });
    arrayCombinado.sort((a, b) => a - b);
    return arrayCombinado;    
}

// exportar ambas funciones
export { combinarDosArrays, combinarNArrays }