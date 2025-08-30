/*
1.1 Basándote en el array countries crea una lista ul > li dinámicamente en el html que imprima cada uno de los países.
1.2 Elimina el elemento que tenga la clase .fn-remove-me.
1.3 Utiliza el array cars para crear dinámicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".
1.4 Crea dinámicamente en el html una serie de div que contenga un elemento h4 para el título y otro elemento img para la imagen.
*/

// 1.1 Lista de países
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement('ul');
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

// 1.2 Eliminar elemento con clase .fn-remove-me
const elemToDelete = document.querySelector('.fn-remove-me');
if (elemToDelete) {
  elemToDelete.remove();
}

// 1.3 Lista de coches en div data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corolla'];
const targetDiv = document.querySelector('[data-function="printHere"]');
if (targetDiv) {
  const ulCars = document.createElement('ul');
  cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    ulCars.appendChild(li);
  });
  targetDiv.appendChild(ulCars);
}

// 1.4 Crear divs con h4 e imagen
const items = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' }
];
items.forEach(item => {
  const div = document.createElement('div');
  const h4 = document.createElement('h4');
  h4.textContent = item.title;
  const img = document.createElement('img');
  img.src = item.imgUrl;
  div.appendChild(h4);
  div.appendChild(img);
  document.body.appendChild(div);
});