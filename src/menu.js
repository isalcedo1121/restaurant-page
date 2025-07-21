function loadMenu() {
    const content = document.querySelector('#content');
    content.innerHTML = '';

    const headline = document.createElement('h1');
    headline.textContent = 'Our Menu';

    const item1 = document.createElement('p');
    item1.textContent = 'Quack Milk Tea - Classic black milk tea with ducky tapioca pearls.';

    const item2 = document.createElement('p');
    item2.textContent = 'Matcha Pond - Creamy matcha latte with duck-shaped jelly.';

    content.appendChild(headline);
    content.appendChild(item1);
    content.appendChild(item2);
}

export default loadMenu;