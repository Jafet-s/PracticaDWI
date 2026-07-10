const dia = document.getElementById("dia");
const mes = document.getElementById("mes");
const anio = document.getElementById("anio");

for(let i=1;i<=31;i++){

    const option=document.createElement("option");
    option.value=i;
    option.textContent=i;
    dia.appendChild(option);

}

const meses=[
"Enero",
"Febrero",
"Marzo",
"Abril",
"Mayo",
"Junio",
"Julio",
"Agosto",
"Septiembre",
"Octubre",
"Noviembre",
"Diciembre"
];

meses.forEach((m,index)=>{

    const option=document.createElement("option");
    option.value=index+1;
    option.textContent=m;

    mes.appendChild(option);

});

const actual=new Date().getFullYear();

for(let i=actual;i>=1900;i--){

    const option=document.createElement("option");
    option.value=i;
    option.textContent=i;

    anio.appendChild(option);

}

document
.getElementById("formEdad")
.addEventListener("submit",function(e){

e.preventDefault();

const d=parseInt(dia.value);
const m=parseInt(mes.value);
const a=parseInt(anio.value);

const nacimiento=new Date(a,m-1,d);

if(
nacimiento.getDate()!=d ||
nacimiento.getMonth()!=m-1 ||
nacimiento.getFullYear()!=a
){

document.getElementById("resultadoEdad").innerHTML=
"Fecha inválida";

return;

}

const hoy=new Date();

let años=hoy.getFullYear()-a;
let meses=hoy.getMonth()-(m-1);

if(hoy.getDate()<d){

meses--;

}

if(meses<0){

años--;
meses+=12;

}

document.getElementById("resultadoEdad").innerHTML=
`Edad: <strong>${años}</strong> años y <strong>${meses}</strong> meses`;

});