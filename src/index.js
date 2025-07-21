import './style.css';

import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';

function addNavEvents() {
    document.querySelector('#btn-home').addEventListener('click', loadHome);
    document.querySelector('#btn-menu').addEventListener('click', loadMenu);
    document.querySelector('#btn-contact').addEventListener('click', loadContact);
}

loadHome();
addNavEvents();