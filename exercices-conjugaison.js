(()=>{"use strict";
const lessons={
present:["Présent de l’indicatif",[
{type:"radio",q:"Nous ___ nos devoirs. (finir)",o:["finissons","finissez","finissent"],a:[0],why:"Avec « nous », on écrit « nous finissons »."},
{type:"check",q:"Coche toutes les formes au présent.",o:["tu prends","ils prenaient","vous faites","je chanterai"],a:[0,2],why:"« tu prends » et « vous faites » sont au présent."}
]],
imparfait:["Imparfait de l’indicatif",[
{type:"radio",q:"Quand nous étions petits, nous ___ au parc. (jouer)",o:["jouons","jouions","jouerons"],a:[1],why:"À l’imparfait : nous jouions."},
{type:"check",q:"Coche les terminaisons de l’imparfait.",o:["-ais","-ait","-ons","-aient","-ions","-iez"],a:[0,1,3,4,5],why:"Les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient."}
]],
futur:["Futur simple",[
{type:"radio",q:"Demain, vous ___ le musée. (visiter)",o:["visitez","visitiez","visiterez"],a:[2],why:"Au futur simple : vous visiterez."},
{type:"check",q:"Coche les formes au futur simple.",o:["je serai","tu as","nous irons","ils feront"],a:[0,2,3],why:"Serai, irons et feront sont au futur simple."}
]],
"passe-simple":["Passé simple",[
{type:"radio",q:"Le héros ___ la porte. (ouvrir)",o:["ouvre","ouvrit","ouvrira"],a:[1],why:"« Il ouvrit » est au passé simple."},
{type:"check",q:"Coche les formes au passé simple.",o:["il entra","nous chantâmes","tu entres","elles partirent"],a:[0,1,3],why:"« Il entra », « nous chantâmes » et « elles partirent » sont au passé simple."}
]],
"passe-compose":["Passé composé",[
{type:"radio",q:"Elles ___ une lettre. (écrire)",o:["ont écrit","sont écrit","avaient écrire"],a:[0],why:"Écrire se conjugue avec avoir : elles ont écrit."},
{type:"check",q:"Coche les phrases correctement écrites.",o:["Elle est partie.","Ils ont fini.","Elles sont arrivées.","Nous sommes mangé."],a:[0,1,2],why:"Avec être, le participe passé s’accorde avec le sujet. On dit « nous avons mangé »."}
]],
"plus-que-parfait":["Plus-que-parfait",[
{type:"radio",q:"Quand elle est arrivée, nous ___ déjà ___. (partir)",o:["sommes / partis","avions / parti","étions / partis"],a:[2],why:"Partir se conjugue avec être : nous étions partis."},
{type:"check",q:"Coche les formes au plus-que-parfait.",o:["j’avais compris","tu étais venu","ils auront fini","nous avions vu"],a:[0,1,3],why:"Avoir ou être à l’imparfait + participe passé."}
]],
imperatif:["Impératif présent",[
{type:"radio",q:"Quelle consigne convient à « vous » avec écouter ?",o:["Vous écoutez !","Écoutez !","Écouter !"],a:[1],why:"À l’impératif, on ne met pas le pronom sujet : « Écoutez ! »"},
{type:"check",q:"Coche les formes à l’impératif.",o:["Finissons !","Tu prends !","Prenez !","Écoute !"],a:[0,2,3],why:"L’impératif se conjugue à tu, nous et vous, sans pronom sujet."}
]]
};
const root=document.getElementById("exercise-page");
const params=new URLSearchParams(location.search);
const key=params.get("lecon");
const lesson=lessons[key];
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
if(!lesson){root.append(make("h1","","Leçon introuvable"),make("p","","Reviens au sommaire de conjugaison et choisis une leçon."));}
else{
document.title="Exercices – "+lesson[0];
root.append(make("p","eyebrow","ENTRAÎNEMENT · FRANÇAIS 5e"),make("h1","","✏️ Exercices : "+lesson[0]),make("p","intro","Réponds aux deux exercices, puis clique sur « Corriger ». Les bonnes réponses restent telles quelles : seules les erreurs sont affichées et expliquées."));
const form=make("form","exercise-form");form.addEventListener("submit",e=>e.preventDefault());
lesson[1].forEach((q,i)=>{
const field=make("fieldset","question"),legend=make("legend","",(i+1)+". "+q.q),choices=make("div","choices");
field.append(legend);
q.o.forEach((option,n)=>{
const label=make("label","option"),input=document.createElement("input");
input.type=q.type==="radio"?"radio":"checkbox";input.name="q"+i;input.value=String(n);
label.append(input,document.createTextNode(option));choices.append(label);
});
field.append(choices);form.append(field);
});
const actions=make("div","actions"),correct=make("button","correct","Corriger"),reset=make("button","reset","Recommencer");
correct.type="button";reset.type="button";reset.addEventListener("click",()=>{form.reset();feedback.replaceChildren()});actions.append(correct,reset);
const feedback=make("section","feedback");feedback.setAttribute("aria-live","polite");
correct.addEventListener("click",()=>{
feedback.replaceChildren();let right=0;
lesson[1].forEach((q,i)=>{
const selected=Array.from(form.querySelectorAll('input[name="q'+i+'"]:checked')).map(x=>Number(x.value)).sort((a,b)=>a-b);
const expected=q.a.slice().sort((a,b)=>a-b);
const ok=selected.length===expected.length&&selected.every((v,n)=>v===expected[n]);
if(ok){right++;return;}
const item=make("article","wrong-answer");
item.append(make("h2","","Exercice "+(i+1)+" : à corriger"),make("p","correct-answer","Bonne réponse : "+expected.map(n=>q.o[n]).join(", ")+"."),
make("p","explanation",q.why));feedback.append(item);
});
if(right===2)feedback.append(make("p","all-good","Bravo ! Tes deux réponses sont correctes."));
else feedback.prepend(make("p","score","Résultat : "+right+" / 2. Voici uniquement ce qu’il faut corriger :"));
});
reset.addEventListener("click",()=>feedback.replaceChildren());
form.append(actions,feedback);root.append(form);
}
})();