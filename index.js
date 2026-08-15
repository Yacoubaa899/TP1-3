const min = document.createElement("span");
const point = document.createElement("span");
const sec = document.createElement("span");
const form = document.querySelector("form");
const compteur = document.querySelector("#compteur");
const term = document.querySelector("#term");
 let retour = 59;
 let minutes;
let secondes ;
compteur.append(min, point, sec);

console.log(compteur);
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const data = new FormData(e.target);
    const valeur = data.get("ok");
e.target.elements.ok.value =""
   let secondetotal = valeur*60;
    minutes = Math.floor(secondetotal/60);
   secondes = Math.round((valeur-minutes)*100) ;
  
   loop();
  
});

const loop= ()=>{
     min.classList.remove("couleur");
          sec.classList.remove("couleur");
           term.classList.remove("terminer");
    setTimeout(() => {
        if(minutes> 0 && secondes>0){
            secondes --;
            min.textContent = minutes;
            point.textContent= ":";
            sec.textContent = secondes;
           
            loop();
        }else if(minutes>0 && secondes=== 0){
            minutes -- ;
             min.textContent = minutes;
            point.textContent= ":";
            sec.textContent = retour;
            secondes = retour;
           
            loop();

        }
        else{
            min.textContent = 0;
            point.textContent= ":";
            sec.textContent = 00;
          min.classList.add("couleur");
          sec.classList.add("couleur");
            term.classList.add("terminer");
        }

    }, 1000);
};
