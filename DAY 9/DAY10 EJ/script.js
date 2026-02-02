
const increaseCounterButtonElement = document.querySelector('button[id="increase_count"]');

increaseCounterButtonElement.addEventListener('click' , () => { 
    document.querySelector('strong[class=counter]').innerHTML = counter ? counter : 1;

counter++;

});

let counter = 0;