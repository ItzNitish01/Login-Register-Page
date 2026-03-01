const card = document.getElementById('card');
const toRegisterBtn = document.getElementById('toRegister');
const toLoginBtn = document.getElementById('toLogin');

toRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    card.classList.add('active-state');
});

toLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    card.classList.remove('active-state');
});