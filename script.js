function pedido(){
let opt, qtd, total;
opt=parseInt(document.getElementById("lanche").value);
qtd=parseInt(document.getElementById("qts").value);

switch (opt){
case 1:
    total=18*qtd
    sim.innerHTML="R$ "+total
    break;


case 2:
    total=35*qtd
    sim.innerHTML="R$ "+total
    break;

case 3:
    total=8*qtd
    sim.innerHTML="R$ "+total
    break;

case 4:
    total=10*qtd
    sim.innerHTML="R$ "+total
    break;

default:
    alert("Inválido")
}
}