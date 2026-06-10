let quantidadeAulas = document.getElementById("quantAulas");

let total = document.getElementById("total");
let assistidas = document.getElementById("assistidas");
let restantes = document.getElementById("restantes");
let porcentagem = document.getElementById("porcentagem");
let progresso = document.getElementById("progresso");

let btnCadastrar = document.getElementById("btnCadastrar");
let btnAdicionar = document.getElementById("btnAdicionar");

let totAulas = 0;
let aulasAssistidas = 0;


btnCadastrar.addEventListener("click", function(){
   totAulas = Number(quantidadeAulas.value);

   total.textContent = totAulas;
   restantes.textContent = totAulas;

});

btnAdicionar.addEventListener("click", function(){
    if(aulasAssistidas < totAulas){
        aulasAssistidas ++;
        assistidas.textContent = aulasAssistidas;
    }else{
        alert("Todas as aulas foram assistidas!")
    }

    restantes.textContent = totAulas - aulasAssistidas;

    let porcent = (aulasAssistidas / totAulas) * 100;

    porcentagem.textContent = porcent.toFixed(1) + "%";
    
    progresso.style.width = porcent + "%";
});





