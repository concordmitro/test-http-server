let form = document.querySelector('form');
let button = document.querySelector('button');

button.addEventListener('click', function(e){
  console.log('click')
  form.submit()
})