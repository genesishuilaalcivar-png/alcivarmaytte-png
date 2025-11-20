function sumar() {
    var n1 = parseFloat(document.getElementById("n1").value) || 0;
    var n2 = parseFloat(document.getElementById("n2").value) || 0;
    var n3 = parseFloat(document.getElementById("n3").value) || 0;

    var total = n1 + n2 + n3;

    document.getElementById("Total").value = total;
}

function obtener_texto1(){
    var a = document.getElementById("sumar").value;
    alert(a);
}
function obtener_texto2(){
    var a = document.getElementById("h2").textContent;
    alert(a);
}


function agregar(){ 
    document.getElementById("div1").innerHTML ="Hola <input type ='text'>";
}

function aumentar(){
    document.getElementById("div1").innerHTML += "<br> asdf";
}

function eliminar(){ 
    document.getElementById("div1").remove();
}

function vaciar(){ 
    document.getElementById("div1").innerHTML = "";
}

function aumentar_con_html(){
    document.getElementById("div1").innerHTML += "Hola <input type = 'text' >";
}

document.getElementById("cambiar_fondo").addEventListener("click", function(){
    document.getElementById("midiv").style.backgroundColor ="green";
});
document.getElementById("cambiar_color").addEventListener("click", function(){
    document.getElementById("midiv").style.color ="white";
});
document.getElementById("borde").addEventListener("click", function(){
    document.getElementById("midiv").style.border="3px solid black";
});
document.getElementById("negrita").addEventListener("click", function(){
    document.getElementById("midiv").style.fontWeight ="bold";
});
document.getElementById("agregar_clase").addEventListener("click", function(){
    document.getElementById("midiv").classList.add =("miestilo");
});
document.getElementById("quitar_clase").addEventListener("click", function(){
    document.getElementById("midiv").classList.remove =("miestilo");
});
