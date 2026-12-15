(() => {
"use strict";
const exercises={
present:{title:"Le présent de l’indicatif",questions:[
{type:"radio",question:"Nous ___ nos devoirs. (finir)",choices:["finissons","finissez","finissent"],answer:[0],explanation:"Avec « nous », on écrit : nous finissons."},
{type:"checkbox",question:"Coche toutes les formes au présent.",choices:["tu prends","ils prenaient","vous faites","je chanterai"],answer:[0,2],explanation:"« Tu prends » et « vous faites » sont au présent."}],
writing:[
["Nous (prendre) le bus chaque matin.","Nous prenons le bus chaque matin.","Prendre au présent avec « nous » : nous prenons."],
["Tu (faire) tes devoirs après le goûter.","Tu fais tes devoirs après le goûter.","Faire au présent avec « tu » : tu fais."],
["Les élèves (être) attentifs en classe.","Les élèves sont attentifs en classe.","Être au présent avec « les élèves » : ils sont."]]},
imparfait:{title:"L’imparfait de l’indicatif",questions:[
{type:"radio",question:"Quand nous étions petits, nous ___ au parc. (jouer)",choices:["jouons","jouions","jouerons"],answer:[1],explanation:"À l’imparfait, on écrit : nous jouions."},
{type:"checkbox",question:"Coche les terminaisons de l’imparfait.",choices:["-ais","-ait","-ons","-aient","-ions","-iez"],answer:[0,1,3,4,5],explanation:"Les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient."}],
writing:[
["Quand elle était petite, elle (jouer) au parc.","Quand elle était petite, elle jouait au parc.","Jouer à l’imparfait avec « elle » : elle jouait."],
["Tous les étés, nous (aller) à la mer.","Tous les étés, nous allions à la mer.","Aller à l’imparfait avec « nous » : nous allions."],
["Avant, vous (avoir) un chien.","Avant, vous aviez un chien.","Avoir à l’imparfait avec « vous » : vous aviez."]]},
futur:{title:"Le futur simple",questions:[
{type:"radio",question:"Demain, vous ___ le musée. (visiter)",choices:["visitez","visitiez","visiterez"],answer:[2],explanation:"Au futur simple, on écrit : vous visiterez."},
{type:"checkbox",question:"Coche les formes au futur simple.",choices:["je serai","tu as","nous irons","ils feront"],answer:[0,2,3],explanation:"« Je serai », « nous irons » et « ils feront » sont au futur simple."}],
writing:[
["Demain, vous (visiter) le musée.","Demain, vous visiterez le musée.","Visiter au futur simple avec « vous » : vous visiterez."],
["La semaine prochaine, nous (partir) en voyage.","La semaine prochaine, nous partirons en voyage.","Partir au futur simple avec « nous » : nous partirons."],
["Plus tard, elle (être) vétérinaire.","Plus tard, elle sera vétérinaire.","Être au futur simple avec « elle » : elle sera."]]},
"passe-simple":{title:"Le passé simple",questions:[
{type:"radio",question:"Le héros ___ la porte. (ouvrir)",choices:["ouvre","ouvrit","ouvrira"],answer:[1],explanation:"« Il ouvrit » est au passé simple."},
{type:"checkbox",question:"Coche les formes au passé simple.",choices:["il entra","nous chantâmes","tu entres","elles partirent"],answer:[0,1,3],explanation:"« Il entra », « nous chantâmes » et « elles partirent » sont au passé simple."}],
writing:[
["Le chevalier (ouvrir) la porte du château.","Le chevalier ouvrit la porte du château.","Ouvrir au passé simple avec « il » : il ouvrit."],
["Soudain, les soldats (arriver) au village.","Soudain, les soldats arrivèrent au village.","Arriver au passé simple avec « ils » : ils arrivèrent."],
["La princesse (apercevoir) une lumière.","La princesse aperçut une lumière.","Apercevoir au passé simple avec « elle » : elle aperçut."]]},
"passe-compose":{title:"Le passé composé",questions:[
{type:"radio",question:"Elles ___ une lettre. (écrire)",choices:["ont écrit","sont écrit","avaient écrire"],answer:[0],explanation:"Écrire se conjugue avec avoir : elles ont écrit."},
{type:"checkbox",question:"Coche les phrases correctement écrites.",choices:["Elle est partie.","Ils ont fini.","Elles sont arrivées.","Nous sommes mangé."],answer:[0,1,2],explanation:"Avec être, le participe passé s’accorde avec le sujet. On écrit : nous avons mangé."}],
writing:[
["Elles (écrire) une lettre à leur amie.","Elles ont écrit une lettre à leur amie.","Écrire au passé composé : elles ont écrit."],
["Nous (voir) un magnifique château.","Nous avons vu un magnifique château.","Voir se conjugue avec avoir : nous avons vu."],
["Mes cousines (arriver) en avance.","Mes cousines sont arrivées en avance.","Arriver se conjugue avec être ; le participe passé s’accorde avec « mes cousines » ."]]},
"plus-que-parfait":{title:"Le plus-que-parfait",questions:[
{type:"radio",question:"Quand le train est arrivé, les voyageurs ___ déjà ___. (partir)",choices:["sommes / partis","avions / parti","étaient / partis"],answer:[2],explanation:"Partir se conjugue avec être : les voyageurs étaient déjà partis."},
{type:"checkbox",question:"Coche les formes au plus-que-parfait.",choices:["j’avais compris","tu étais venu","ils auront fini","nous avions vu"],answer:[0,1,3],explanation:"Le plus-que-parfait se forme avec avoir ou être à l’imparfait, suivi du participe passé."}],
writing:[
["Quand le train est arrivé, les voyageurs (partir) depuis longtemps.","Quand le train est arrivé, les voyageurs étaient partis depuis longtemps.","Partir au plus-que-parfait : ils étaient partis."],
["Elle (finir) son travail avant le dîner.","Elle avait fini son travail avant le dîner.","Finir au plus-que-parfait : elle avait fini."],
["Vous (lire) ce livre avant les vacances.","Vous aviez lu ce livre avant les vacances.","Lire au plus-que-parfait : vous aviez lu."]]},
imperatif:{title:"L’impératif présent",questions:[
{type:"radio",question:"Quelle consigne convient à « vous » avec écouter ?",choices:["Vous écoutez !","Écoutez !","Écouter !"],answer:[1],explanation:"À l’impératif, on ne met pas le pronom sujet : Écoutez !"},
{type:"checkbox",question:"Coche les formes à l’impératif.",choices:["Finissons !","Tu prends !","Prenez !","Écoute !"],answer:[0,2,3],explanation:"L’impératif se conjugue à tu, nous et vous, sans pronom sujet."}],
writing:[
["À vous : (écouter) attentivement la consigne !","À vous : écoutez attentivement la consigne !","À l’impératif présent avec « vous » : écoutez."],
["Les enfants, (être) prudents !","Les enfants, soyez prudents !","Être à l’impératif avec « vous » : soyez."],
["Pour réussir, (faire) de votre mieux !","Pour réussir, faites de votre mieux !","Faire à l’impératif avec « vous » : faites."]]}
};
const overlay=document.getElementById("exercise-overlay"),modal=overlay?.querySelector(".exercise-modal"),content=document.getElementById("exercise-content"),title=document.getElementById("exercise-title"),closeButton=document.getElementById("exercise-close");
if(!overlay||!modal||!content||!title||!closeButton){console.error("La fenêtre des exercices est incomplète.");return;}
let previousFocus=null,previousBodyOverflow="";
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function normalize(s){return s.toLocaleLowerCase("fr-FR").replace(/[’‘]/g,"'").replace(/[.!?;:]+$/g,"").replace(/\s+/g," ").trim();}
function close(){if(overlay.hidden)return;overlay.hidden=true;document.body.style.overflow=previousBodyOverflow;if(previousFocus&&previousFocus.isConnected)previousFocus.focus();}
function renderFirst(lesson){
content.replaceChildren();content.append(el("p","exercise-progress","Exercice 1 sur 2 · Questions"),el("p","exercise-step-intro","Réponds aux deux questions, puis clique sur « Corriger ». Ensuite, passe à l’exercice suivant."));
const form=el("form","exercise-form");form.noValidate=true;form.addEventListener("submit",e=>e.preventDefault());
lesson.questions.forEach((q,i)=>{const fs=el("fieldset","exercise-question");fs.append(el("legend","",(i+1)+". "+q.question));const choices=el("div","exercise-options");q.choices.forEach((choice,j)=>{const label=el("label","exercise-option"),input=document.createElement("input");input.type=q.type;input.name="question-"+i;input.value=String(j);label.append(input,document.createTextNode(choice));choices.append(label);});fs.append(choices);form.append(fs);});
const actions=el("div","exercise-actions"),correct=el("button","exercise-correct","Corriger"),reset=el("button","exercise-reset","Recommencer"),next=el("button","exercise-next","Suivant →");[correct,reset,next].forEach(b=>b.type="button");next.hidden=true;actions.append(correct,reset,next);
const feedback=el("section","exercise-feedback");feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");form.addEventListener("change",()=>{feedback.replaceChildren();next.hidden=true;});
correct.addEventListener("click",()=>{feedback.replaceChildren();let score=0;const wrong=[];lesson.questions.forEach((q,i)=>{const got=Array.from(form.querySelectorAll('input[name="question-'+i+'"]:checked')).map(x=>Number(x.value)).sort((a,b)=>a-b),expected=q.answer.slice().sort((a,b)=>a-b);if(got.length===expected.length&&got.every((v,j)=>v===expected[j]))score++;else wrong.push({q,i,expected});});if(!wrong.length)feedback.append(el("p","exercise-all-good","Bravo ! Tes deux réponses sont correctes."));else{feedback.append(el("p","exercise-score","Résultat : "+score+" / "+lesson.questions.length+". Voici uniquement les réponses à corriger :"));wrong.forEach(({q,i,expected})=>{const box=el("article","exercise-wrong");box.append(el("h3","","Question "+(i+1)+" : à corriger"),el("p","exercise-answer","Bonne réponse : "+expected.map(j=>q.choices[j]).join(", ")+ "."),el("p","exercise-why",q.explanation));feedback.append(box);});}next.hidden=false;});
reset.addEventListener("click",()=>{form.reset();feedback.replaceChildren();next.hidden=true;});next.addEventListener("click",()=>{renderSecond(lesson);modal.scrollTop=0;});form.append(actions,feedback);content.append(form);
}
function renderSecond(lesson){
content.replaceChildren();content.append(el("p","exercise-progress","Exercice 2 sur 2 · Trois phrases à conjuguer"),el("p","exercise-step-intro","Conjugue le verbe indiqué entre parenthèses au temps étudié. Écris chaque phrase en entier."));
const form=el("form","exercise-form");form.noValidate=true;form.addEventListener("submit",e=>e.preventDefault());const inputs=[];
lesson.writing.forEach((item,i)=>{const fs=el("fieldset","exercise-question");fs.append(el("legend","","Phrase "+(i+1)),el("p","exercise-writing-prompt",item[0]));const label=el("label","exercise-writing-label","Ta phrase complète"),input=el("input","exercise-writing-input");input.type="text";input.autocomplete="off";input.spellcheck=false;input.placeholder="Écris toute la phrase ici…";input.setAttribute("aria-label","Réponse à la phrase "+(i+1));label.append(input);fs.append(label);form.append(fs);inputs.push(input);});
const actions=el("div","exercise-actions"),correct=el("button","exercise-correct","Corriger"),reset=el("button","exercise-reset","Recommencer"),back=el("button","exercise-reset","← Retour à l’exercice 1");[correct,reset,back].forEach(b=>b.type="button");actions.append(correct,reset,back);
const feedback=el("section","exercise-feedback");feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
correct.addEventListener("click",()=>{feedback.replaceChildren();let score=0;lesson.writing.forEach((item,i)=>{const box=el("article","exercise-wrong");if(normalize(inputs[i].value)===normalize(item[1])){score++;box.className="exercise-all-good";box.append(el("h3","","Phrase "+(i+1)+" : correct !"));}else box.append(el("h3","","Phrase "+(i+1)+" : à corriger"),el("p","exercise-answer","Phrase correcte : "+item[1]),el("p","exercise-why",item[2]));feedback.append(box);});feedback.prepend(el("p","exercise-score","Résultat : "+score+" / 3 phrases correctes."));});
reset.addEventListener("click",()=>{inputs.forEach(i=>i.value="");feedback.replaceChildren();inputs[0].focus();});back.addEventListener("click",()=>{renderFirst(lesson);modal.scrollTop=0;});form.append(actions,feedback);content.append(form);inputs[0].focus();
}
function open(key,trigger){const lesson=exercises[key];if(!lesson)return;previousFocus=trigger;title.textContent="✏️ Exercices : "+lesson.title;renderFirst(lesson);previousBodyOverflow=document.body.style.overflow;overlay.hidden=false;document.body.style.overflow="hidden";closeButton.focus();}
document.querySelectorAll("[data-exercise]").forEach(button=>button.addEventListener("click",()=>open(button.dataset.exercise,button)));
closeButton.addEventListener("click",close);overlay.addEventListener("click",e=>{if(e.target===overlay)close();});
document.addEventListener("keydown",e=>{if(overlay.hidden)return;if(e.key==="Escape"){e.preventDefault();close();return;}if(e.key==="Tab"){const focusable=Array.from(modal.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])')).filter(n=>!n.disabled&&!n.hidden&&n.getClientRects().length>0);if(!focusable.length){e.preventDefault();modal.focus();}else if(!modal.contains(document.activeElement)){e.preventDefault();(e.shiftKey?focusable[focusable.length-1]:focusable[0]).focus();}else if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable[focusable.length-1].focus();}else if(!e.shiftKey&&document.activeElement===focusable[focusable.length-1]){e.preventDefault();focusable[0].focus();}}});
const requested=new URLSearchParams(window.location.search).get("lecon");if(requested&&exercises[requested])open(requested,null);
})();