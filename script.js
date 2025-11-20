let menuVisible = false;
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList ="";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList ="responsive";
        menuVisible = true;
    }
}


function seleccionar(){
    document.getElementById("nav").classList = "";
    menuVisible = false;
}
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >= 300){
        let habilidades = document.getElementsByClassName("progreso");
        habilidades[0].classList.add("Illustrator");
        habilidades[1].classList.add("Photoshop");
        habilidades[2].classList.add("Capcut");
        habilidades[3].classList.add("Figma");
        habilidades[4].classList.add("DaVinci");
        habilidades[5].classList.add("Proactiva");
        habilidades[6].classList.add("Competente");
        habilidades[7].classList.add("Adaptable");
        habilidades[8].classList.add("Comprometida");
    }
}
window.onscroll = function(){
    efectoHabilidades();
} 