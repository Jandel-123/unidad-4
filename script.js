// Elementos del DOM
const hamburger = document.getElementById('hamburger');
const menuContainer = document.getElementById('menu-container');
const menuOverlay = document.getElementById('menuOverlay');

// Toggle menú hamburguesa
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  menuContainer.classList.toggle('active');
  menuOverlay.classList.toggle('active');
  document.body.style.overflow = menuContainer.classList.contains('active') ? 'hidden' : '';
});

// Cerrar menú al hacer click en el overlay
menuOverlay.addEventListener('click', () => {
  hamburger.classList.remove('active');
  menuContainer.classList.remove('active');
  menuOverlay.classList.remove('active');
  document.body.style.overflow = '';
});

// Función para cerrar el menú móvil
function cerrarMenuMovil() {
  if (window.innerWidth <= 768) {
    hamburger.classList.remove('active');
    menuContainer.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Función para cambiar de sección
function cambiarSeccion(enlace, element) {
  // Remover clase active de todos los enlaces
  document.querySelectorAll('#menu-container a').forEach(a => {
    a.classList.remove('active');
  });
  
  // Agregar clase active al enlace clickeado
  if (element) {
    element.classList.add('active');
  }
  
  // Ocultar todas las secciones
  document.querySelectorAll('.galeria').forEach(section => {
    section.classList.remove('active');
  });
  
  // Mostrar la sección correspondiente
  const section = document.querySelector(enlace);
  if (section) {
    section.classList.add('active');
    section.scrollIntoView({ behavior: "smooth" });
  }

  // Cerrar menú móvil después de seleccionar
  cerrarMenuMovil();
}

// Cargar menú dinámico
menuData.menu.forEach(opcion => {
  const menuItem = document.createElement("div");
  menuItem.className = "menu-item";
  
  if (opcion.submenu && opcion.submenu.length > 0) {
    menuItem.classList.add('has-submenu');
  }

  const link = document.createElement("a");
  link.textContent = opcion.nombre;
  link.href = opcion.enlace;
  link.dataset.section = opcion.enlace.substring(1);

  link.addEventListener("click", e => {
    e.preventDefault();
    
    // En móvil, si tiene submenú, toggle el submenú
    if (window.innerWidth <= 768 && opcion.submenu.length > 0) {
      menuItem.classList.toggle('open');
    } else {
      // En desktop o sin submenú, cambiar sección
      cambiarSeccion(opcion.enlace, link);
    }
  });

  menuItem.appendChild(link);

  // Crear submenú si existe
  if (opcion.submenu && opcion.submenu.length > 0) {
    const submenu = document.createElement("div");
    submenu.className = "submenu";

    opcion.submenu.forEach(subopcion => {
      const sublink = document.createElement("a");
      sublink.textContent = subopcion.nombre;
      sublink.href = subopcion.enlace;
      sublink.dataset.section = subopcion.enlace.substring(1);

      sublink.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        cambiarSeccion(subopcion.enlace, sublink);
      });

      submenu.appendChild(sublink);
    });

    menuItem.appendChild(submenu);
  }

  menuContainer.appendChild(menuItem);
});

// Marcar el enlace de Inicio como activo inicialmente
document.querySelector('#menu-container a[data-section="inicio"]').classList.add('active');

// Cargar imágenes cuando el DOM esté listo
Object.keys(imagenes).forEach(categoria => {
  const div = document.querySelector(`#${categoria} .imagenes`);
  if (div) {
    imagenes[categoria].forEach(url => {
      const img = document.createElement("img");
      img.src = url;
      img.alt = `Ropa de ${categoria}`;
      img.loading = "lazy";
      div.appendChild(img);
    });
  }
});

// Ajustar comportamiento al cambiar tamaño de ventana
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('active');
      menuContainer.classList.remove('active');
      menuOverlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Cerrar todos los submenús abiertos
      document.querySelectorAll('.menu-item.open').forEach(item => {
        item.classList.remove('open');
      });
    }
  }, 250);
});