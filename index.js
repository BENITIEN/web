const navbar = document.querySelector('.opened');
navbar.addEventListener('click', () => {
    const container = document.querySelector('.container');
    container.classList.toggle('opened');
});