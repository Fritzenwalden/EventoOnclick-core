function configurarBotonLike(idBoton, idContador) {
  const boton = document.getElementById(idBoton);
  const contador = document.getElementById(idContador);

  let cantidadLikes = 0; 

  boton.addEventListener("click", function() {
    cantidadLikes++; 
    contador.textContent = cantidadLikes + " Me gusta";
  });

}

configurarBotonLike("btn-like-1", "contador-1");
configurarBotonLike("btn-like-2", "contador-2");

const botonGato = document.getElementById("btn-like-1");
botonGato.addEventListener("click", function(){
    alert("Te gusta el gatito atigrado ≽^•⩊•^≼")
});

var botonPerro = document.getElementById("btn-like-2");
botonPerro.addEventListener("click", function(){
    alert("Te gustan los golden Retrievers ʕ •ᴥ•ʔ")
});

const btnLogout = document.getElementById("btn-logout");
let sesionIniciada = false;

btnLogout.addEventListener("click", function(){
    if(sesionIniciada){
        btnLogout.textContent = "Iniciar Sesión";
        sesionIniciada = false;
    }else{
        btnLogout.textContent = "Cerrar Sesión";
        sesionIniciada = true;
    }
});

const btnAgregar = document.getElementById("btn-agregar");
btnAgregar.addEventListener("click", function(){
    btnAgregar.style.display = "none";
})