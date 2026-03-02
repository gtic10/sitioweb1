//obtener el boton por su ID que se puso
const boton1=document.getElementById('tilin');

// Agregar un evento al boton
boton1.addEventListener('click',function(){
    alert("YEAHH");
});

function toggleMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    if (menu.style.width === "100%") {
        menu.style.width = "0";
    } else {
        menu.style.width = "100%";
    }
}

function toggleServices() {
    const submenu = document.getElementById("mobileServices");

    if (submenu.style.display === "block") {
        submenu.style.display = "none";
    } else {
        submenu.style.display = "block";
    }
}