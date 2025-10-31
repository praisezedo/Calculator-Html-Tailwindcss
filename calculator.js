const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value; 
}
function calculateResult() {
     try {
        display.value = eval(display.value);
     } 
     catch (error) {
        display.value = 'Error';
     } 
}
function clearInput() {
    display.value = '';
}
function deleteInput() {
    display.value = display.value.slice(0 , 1);
}