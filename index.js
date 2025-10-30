var x = 5;
let y = 10;
const z = 15;
x = 15;
y = 20;
z = 25;//on peut pas réassigner une constante 
console.log(x);
console.log(y);
console.log(z);


function testScope(){
    if(true){
        var a = "var visible partout";
        let b = "let visible ici seulement";
        
    }
    console.log(a);
    console.log(b);//erreur car b n'est pas défini en dehors du bloc if
}
testScope();


function sayHello(name){
    return `Bonjour ${name}`;
}
const sayHelloArrow = (name) => `Bonjour ${name}`;
console.log(sayHello("Rania"));
console.log(sayHelloArrow("Rania"));
//Les fonctions classiques sont "hoistées", c’est-à-dire qu’elles sont chargées en mémoire avant l’exécution du code.
//Les fonctions fléchées, elles, ne sont pas hoistées. Elles sont stockées dans une constante ou une variable, donc elles n’existent qu’après leur définition.


const person = {
    name:"Sara",
    sayHello: function(){
        console.log("Bonjour"+this.name);
    },
    sayHelloArrow :() =>{
        console.log("Bonjour"+this.name);
    },
    };
person.sayHello();
person.sayHelloArrow();//le this dans une fonction fléchée ne fait pas référence à l'objet courant


import message,{PI,carre}from"./mathUtils.js";
message();
console.log("PI=",PI);
console.log("Carré de 5=",carre(5));


const fruits = ["pomme","banane","orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);
const nums=[1,2,3,4,5];
console.log(nums.map(n=>n*2));//map() parcourt un tableau et crée un nouveau tableau en transformant chaque élément selon une fonction donnée.
console.log(nums.filter(n=>n%2===0));//filter() parcourt un tableau et garde uniquement les éléments qui respectent une condition (celle que tu définis dans la fonction).
console.log(nums.reduce((sum,n)=>sum+n,0));//reduce() “réduit” un tableau à une seule valeur (nombre, chaîne, objet, etc.)en accumulant un résultat selon une fonction donnée.
console.log(nums.find(n => n>3));//find() renvoie le premier élément du tableau qui respecte une condition (la fonction de test que tu lui donnes).
console.log(nums.some(n => n<0));//some() vérifie si au moins un élément du tableau satisfait la condition.
console.log(nums.every(n =>n>0));//every() vérifie si tous les éléments du tableau respectent une condition.


const user ={ id: 1,name:"Ali",city:"Rabat"};
//Destructuration:La déstructuration permet d’extraire des valeurs depuis un objet ou un tableau pour les mettre directement dans des variables.
const {name,city}=user;
console.log(`${name} habite à ${city}`);
//Renommage:Le renommage te permet de changer le nom de la variable lors de la déstructuration.
const { name: fullName,...rest}=user;
console.log(fullName);
console.log(rest);


const p = new Promise((resolve) =>{
    setTimeout(() =>resolve("Opération terminée!"),2000);
});
p.then(result=>console.log(result));


async function getUsers(){
    try{
        const res=await fetch("https://jsonplaceholder.typicode.com/users");
        const data =await res.json();
        console.log(data);
    }catch(e){
        console.error("Erreur:",e.message);
        }
    }
    getUsers();


const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name},il est ${hour}h`);


const arr1 = [1,2];
const arr2 = [...arr1,3,4];
console.log(arr2);
function sum(...numbers){
    return numbers.reduce((a,b)=>a+b,0);

}
console.log(sum(1,2,3,4));


const settings = {theme: null};
console.log(settings.theme??"light");

const user2 = { profile:{ email: "x@y.com"}};
console.log(user2.profile?.email);
console.log(user2.address?.city);


const produits =[
    {nom:"Lait",prix:10,expireLe:"2025-12-01"},
    {nom: "Yaourt" ,prix: 5,expireLe: "2024-01-01"},
    {nom: "Jus",prix:8,expireLe:"2026-02-15"},
];
const aujourdHui= new Date();
const valides=produits.filter(p=>new Date(p.expireLe)>aujourdHui);
const total = valides.reduce((s,p)=>s+p.prix,0);
console.log("Produits valides :",valides);
console.log("Total:",total,"DH");




