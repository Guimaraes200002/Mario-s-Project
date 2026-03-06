const form = document.querySelector('.Contact-Form');
const mask = document.querySelector('.Form-Mask');

function openContactForm() {
    mask.style.visibility = 'visible';
    form.style.left = '50%';
}

function closeContactForm() {
    mask.style.visibility = 'hidden';
    form.style.left = '-150px';
}