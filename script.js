//add max e min no input pelo js, o minimo vai ser o ano atual menos 100 e o max vai ser até o ano atual
const inputAno = document.querySelector("#inputAno");
const image = document.querySelector("img")
const p = document.querySelector("#idade")
const hoje = new Date();
let ano = Number(hoje.getFullYear());
let nascMin = ano - 110;
inputAno.min = nascMin;
inputAno.max = ano

    

function verificar(){
const selected = document.querySelector('input[name="genero"]:checked')
const mulher = selected.value == "feminino"
const homem = selected.value == "masculino"
const idade =   ano - inputAno.value

const bebe = idade <= 2;
const criança = idade >= 3 && idade <= 11;
const jovem = idade >= 12 && idade <= 17;
const adulto = idade >= 18 && idade <= 59;
const velho = idade >= 60;

if(mulher && bebe){
image.src = "images/bebe-f.jpg"

  }
  if(homem && bebe){
image.src = "images/bebe-h.jpg"
  }


 if(mulher && criança){
    image.src = "images/kid-f.jpg"
  }



  if(mulher && jovem){
image.src = "images/young-f.jpg"
  }
  if(homem && jovem){
image.src = "images/young-h.jpg"
  }


  if(mulher && adulto){
image.src = "images/adult-f.jpg"
  }
   if(homem && adulto){
    image.src = "images/adult-h.jpg"
  }


  if(mulher && velho){
image.src = "images/old-f.jpg"
  }
  if(homem && velho){
image.src = "images/old-h.jpg"
  }
 if(mulher){
    p.innerHTML = `Detectado! Mulher de ${idade} anos.`
 }
 else{
    p.innerHTML = `Detectado! Homem de ${idade} anos.`
 }
  if(homem && criança){
    image.src = "images/kid-h.jpg"
    p.innerHTML = `Detectado! SIX SEVEEEENNSNN`
  }
}
