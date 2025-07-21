import DuckyBobaImg from './assets/ducky-boba.jpg';

function loadHome() {
    const content = document.querySelector('#content');
    content.innerHTML = '';

    const headline = document.createElement('h1');
    headline.textContent = 'Welcome to Ducky Boba!';

    const description = document.createElement('p');
    description.textContent = 'Enjoy a fun boba place with a pond of ducks.';

    const img = document.createElement('img');
    img.src = DuckyBobaImg;
    img.alt = 'A cute ducky bubble tea';
    img.style.width = '100%';

    content.appendChild(headline);
    content.appendChild(description);
    content.appendChild(img);
}

export default loadHome;