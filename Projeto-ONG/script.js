// abre/fecha o menu mobile
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu-links');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
}

// abre/fecha submenus no mobile (tocar no item "Projetos")
document.querySelectorAll('.menu-links > li').forEach((li) => {
  const hasSubmenu = li.querySelector('.submenu');
  if (hasSubmenu) {
    li.querySelector('a').addEventListener('click', (e) => {
      // só previne no mobile
      if (window.matchMedia('(max-width: 768px)').matches) {
        e.preventDefault();
        li.classList.toggle('open');
      }
    });
  }
});


//  ALERTAS E MODAL
function mostrarAlerta() {
  const alerta = document.getElementById('alerta');
  alerta.style.display = 'block';
  setTimeout(() => alerta.style.display = 'none', 3000);
}

function abrirModal() {
  document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}
