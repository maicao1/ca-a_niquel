let imagens = ["cereja.png","limao.png","uva.png"];

function jogar(){

    let sorteio1 = Math.floor(Math.random()*3)
    let sorteio2 = Math.floor(Math.random()*3)
    let so0rteio3 = Math.floor(Math.random()*3)

    document.getElementById("img1").src = imagens[sorteio1]
    document.getElementById("img2").src = imagens[sorteio2]
    document.getElementById("img3").src = imagens[so0rteio3]

    if(sorteio1 == sorteio2 && sorteio2 == so0rteio3){

        document.getElementById("resultado").innerHTML = "Você Venceu!";
        
    }
    else{
        document.getElementById("resultado").innerHTML = "tente novamente";
    }

}

function resetar() {
    document.getElementById("img1").src = "slot.png";
    document.getElementById("img2").src = "slot.png";
    document.getElementById("img3").src = "slot.png";
    document.getElementById("resultado").innerHTML = "Resultado";
}
