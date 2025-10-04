const buttons = document.querySelectorAll('.button');//for all buttons
const body = document.querySelector('body');//body is a tage name 
//there are  many events in a browser.so we can select evants ,perform function and do multiple activities  from evants.
buttons.forEach(function (button) {
  console.log(button);
  //evant is a click activity in this 
  button.addEventListener('click', function (e) {
    console.log(e);
    console.log(e.target);
    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    
  });
});
