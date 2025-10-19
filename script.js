const myUrl = 'http://localhost:5050';
const welcomeBtn = document.querySelector('#welcomeBtn');
const timeBtn = document.querySelector('#timeBtn');
const nameInput = document.querySelector('#nameInput');
const helloNameBtn = document.querySelector('#helloNameBtn');
const outputText = document.querySelector('#outputText');



welcomeBtn.addEventListener('click',  () => {
    outputText.innerHTML = "Welcome to the server!";
})

timeBtn.addEventListener('click', async () => {
    const response = await fetch(`${myUrl}/time`);
    const text = await response.text();
    outputText.innerHTML = text;
})

helloNameBtn.addEventListener('click', async () => {
    const name = nameInput.value;
    const response = await fetch(`${myUrl}/hello?name=${name}`);
    const text = await response.text();
    outputText.innerHTML = text;
})