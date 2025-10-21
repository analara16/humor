const body = document.querySelector("body");
const mensagem = document.querySelector(".mensagem");
const input= document.querySelector(".text").value;
  

function feliz(){
    body.style.backgroundColor = "lightyellow"
    mensagem.textContent = `${input} esta feliz`;

}
 

function triste(){
    body.style.backgroundColor = "lightyellow"
    mensagem.textContent = `${input} esta triste`;

}
 

function mediano(){
    body.style.backgroundColor = "lightyellow"
    mensagem.textContent = `${input} esta rasuável`;

}
 

function raiva(){
    body.style.backgroundColor = "lightyellow"
    mensagem.textContent = `${input} esta bravo`;

}
 

function amando(){
    body.style.backgroundColor = "lightyellow"
    mensagem.textContent = `${input} esta apaixonado`;

}

