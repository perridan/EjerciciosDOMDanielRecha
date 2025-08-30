/*
1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click que ejecute un console.log con la información del evento del click.
1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
*/

// 1.1 Crear botón con id btnToClick y evento click
const btn = document.createElement('button');
btn.id = 'btnToClick';
btn.textContent = 'Haz clic';
document.body.appendChild(btn);
btn.addEventListener('click', (event) => {
  console.log('Evento click:', event);
});

// 1.2 Evento 'focus' en input con clase 'focus'
const inputFocus = document.querySelector('.focus');
if (inputFocus) {
  inputFocus.addEventListener('focus', (event) => {
    console.log('Valor en focus:', event.target.value);
  });
}

// 1.3 Evento 'input' en input con clase 'value'
const inputValue = document.querySelector('.value');
if (inputValue) {
  inputValue.addEventListener('input', (event) => {
    console.log('Valor actual:', event.target.value);
  });
}