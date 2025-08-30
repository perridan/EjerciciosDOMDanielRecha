/*
1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
1.3 Usa querySelector para mostrar por consola todos los p
1.4 Usa querySelector para mostrar por consola todos los elementos con la clase .pokemon
1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe"
1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe"
*/

// 1.1 Botón con clase .showme
const btnShowme = document.querySelector('.showme');
console.log(btnShowme);

// 1.2 H1 con id #pillado
const h1Pillado = document.querySelector('#pillado');
console.log(h1Pillado);

// 1.3 Todos los párrafos
const allParagraphs = document.querySelectorAll('p');
console.log(allParagraphs);

// 1.4 Elementos con clase .pokemon
const pokemonElements = document.querySelectorAll('.pokemon');
console.log(pokemonElements);

// 1.5 Elementos con atributo data-function="testMe"
const testMeElements = document.querySelectorAll('[data-function="testMe"]');
console.log(testMeElements);

// 1.6 Tercer elemento con data-function="testMe"
console.log(testMeElements[2]);