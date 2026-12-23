const menu=document.querySelector('.menu'), links=document.querySelector('.links');
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',links.classList.toggle('open')));
