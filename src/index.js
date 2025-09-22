particlesJS.load('particles', '../src/particles.json', function() {
  console.log('callback - particles-js config loaded');
});



const barss = document.querySelector("#icono-nav");


barss.addEventListener("click", responsiveMenu);
// nav-bar

// Scroll reveal
const header = document.querySelector('.header');
window.addEventListener('scroll', () =>{
    if(window.scrollY >= 110){
        header.classList.add('scrolled');
    }
     else{
        header.classList.remove('scrolled');
    }


});

// menu responsive
function responsiveMenu() {
    var x = document.getElementById('nav');
    if(x.className===""){
        x.className = 'responsive';
    } else{
        x.className ="";
    }
}

//seleccion
function seleccionar(link){
    var opciones = document.querySelectorAll('#links a');
    opciones[0].className ="";
    opciones[1].className ="";
    opciones[2].className ="";
    opciones[3].className ="";
    opciones[4].className ="";
    link.className = 'selecionado';

    var x = document.getElementById('nav'); 
    x.className ="";
}
// efecto 

//detecto el scrolling para aplicar la animación del la barra de habilidades
window.onscroll = ()=> { efectoHabilidades() };

//funcion que aplica la animación de la barra de habilidades
function efectoHabilidades() {
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if (distancia_skills >= 300) {
        document.getElementById("html").classList.add("barra-progreso1");
        document.getElementById("js").classList.add("barra-progreso2");
        document.getElementById("bd").classList.add("barra-progreso3");
        document.getElementById("ps").classList.add("barra-progreso4");
        document.getElementById("lv").classList.add("barra-progreso2");
    }

}  

// Indicador Menu 

// Función para verificar la posición del scroll y activar el hover
function handleScroll() {
    // Obtenemos la posición actual del scroll
    const scrollPosition = window.scrollY;
  
    // Recorremos cada sección y verificamos su posición
    document.querySelectorAll('section').forEach((section) => {
      const sectionTop = section.offsetTop - 50;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');
  
      // Si la posición del scroll está dentro de los límites de la sección
      // activamos el hover en el enlace correspondiente
      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        const link = document.querySelector(`#links a[data-url="${sectionId}"]`);
        activateMenuLink(link);
      }
    });
  
    // Verificamos si el usuario ha llegado al final de la página
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrolledToBottom =
      scrollPosition + windowHeight >= documentHeight - 50;
  
    // Si el usuario ha llegado al final de la página, activamos el hover en el enlace de contacto
    if (scrolledToBottom) {
      const contactLink = document.querySelector(`#links a[data-url="contact"]`);
      activateMenuLink(contactLink);
    }
  }
  
  // Función para activar el hover en el enlace del menú
  function activateMenuLink(link) {

    // Reseteamos el estilo de todos los enlaces
    document.querySelectorAll('#links a').forEach((item) => {
      item.classList.remove('active');
    });
  
    // Aplicamos el estilo activo al enlace especificado
    link.classList.add('active');
  }
  
  // Evento de scroll
  window.addEventListener('scroll', handleScroll);
  
  // Inicialización al cargar la página
  window.addEventListener('load', handleScroll);

  // Scroll REvaeal

  window.sr = ScrollReveal();

  
  sr.reveal('.contenedor-foto', {
    duration: 1000,
    origin: 'left',
    distance: '250px'
  },);
  sr.reveal('.srv', {
    duration: 1000,
    origin: 'bottom',
    distance: '400px'
  },);
  sr.reveal('.sobremi', {
    duration: 1000,
    origin: 'right',
    distance: '100px'
  },);
  sr.reveal('.tta', {
    duration: 1000,
    origin: 'right',
    distance: '100px'
  },);
  sr.reveal('.ttb', {
    duration: 1000,
    origin: 'left',
    distance: '100px'
  },);
  sr.reveal('.proyecto', {
    duration: 800,
    origin: 'top',
    distance: '100px'
  },);
  sr.reveal('.form', {
    duration: 1000,
    origin: 'bottom',
    distance: '100px'
  },);
  
  