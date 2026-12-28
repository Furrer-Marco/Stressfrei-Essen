const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
const dialog = document.querySelector('#plan-dialog');
document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => {
 document.querySelector('#dialog-title').textContent = `${button.dataset.plan}-Tage-Ernährungsplan`;
 document.querySelector('#dialog-price').textContent = `CHF ${button.dataset.price}`;
 dialog.showModal();
}));
