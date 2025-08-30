/*
2.1 Inserta dinámicamente en un html un div vacío con javascript.
2.2 Inserta dinámicamente en un html un div que contenga una p con javascript.
2.3 Inserta dinámicamente en un html un div que contenga 6 p utilizando un loop con javascript.
2.4 Inserta dinámicamente con javascript en un html un h1 con el texto 'Soy dinámico!'.
2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
2.6 Basándote en el array apps crea una lista ul > li con los textos del array.
2.7 Elimina todos los nodos que tengan la clase .fn-remove-me.
2.8 Inserta una p con el texto 'Voy en medio!' entre dos div.
*/

// 2.1 Div vacío
const divVacio = document.createElement('div');
document.body.appendChild(divVacio);

// 2.2 Div con un párrafo
const divConP = document.createElement('div');
const pDentro = document.createElement('p');
pDentro.textContent = 'Soy un párrafo dentro de un div';
divConP.appendChild(pDentro);
document.body.appendChild(divConP);

// 2.3 Div con seis párrafos
const divSeisP = document.createElement('div');
for (let i = 0; i < 6; i++) {
  const p = document.createElement('p');
  p.textContent = `Párrafo ${i + 1}`;
  divSeisP.appendChild(p);
}
document.body.appendChild(divSeisP);

// 2.4 Crear h1 dinámico
const h1Dinamico = document.createElement('h1');
h1Dinamico.textContent = 'Soy dinámico!';
document.body.appendChild(h1Dinamico);

// 2.5 Insertar texto en h2.fn-insert-here
const h2Insert = document.querySelector('h2.fn-insert-here');
if (h2Insert) {
  h2Insert.textContent = 'Wubba Lubba dub dub';
}

// 2.6 Crear lista a partir de un array
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ulApps = document.createElement('ul');
apps.forEach(app => {
  const li = document.createElement('li');
  li.textContent = app;
  ulApps.appendChild(li);
});
document.body.appendChild(ulApps);

// 2.7 Eliminar elementos con clase .fn-remove-me
document.querySelectorAll('.fn-remove-me').forEach(elem => elem.remove());

// 2.8 Insertar un <p> entre dos <div>
const divs = document.querySelectorAll('div');
if (divs.length >= 2) {
  const pMedio = document.createElement('p');
  pMedio.textContent = 'Voy en medio!';
  // Insertamos después del primer div (antes del segundo)
  divs[0].insertAdjacentElement('afterend', pMedio);
}