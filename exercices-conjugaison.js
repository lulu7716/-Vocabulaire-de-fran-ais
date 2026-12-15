(()=>{"use strict";
const S={
present:["Présent de l’indicatif",[
["choice","Nous ___ nos devoirs. (finir)",["finissons","finissez","finissent"],0,"Avec « nous », on écrit « nous finissons ». "],
["check","Coche toutes les formes au présent.",["tu prends","ils prenaient","vous faites","je chanterai"],[0,2],"« tu prends » et « vous faites » sont au présent."],
["write","Rédige une phrase au présent avec « aller ».","Je vais au collège à pied.","Aller : je vais, tu vas, il va, nous allons, vous allez, ils vont."]
]],
imparfait:["Imparfait de l’indicatif",[
["choice","Quand nous étions petits, nous ___ au parc. (jouer)",["jouons","jouions","jouerons"],1,"À l’imparfait : nous jouions."],
["check","Coche les terminaisons de l’imparfait.",["-ais","-ait","-ons","-aient","-ions","-iez"],[0,1,3,4,5],"Les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient."],
["write","Écris une phrase décrivant une habitude passée avec « autrefois ».","Autrefois, je lisais chaque soir.","L’imparfait exprime notamment une habitude passée."]
]],
futur:["Futur simple",[
["choice","Demain, vous ___ le musée. (visiter)",["visitez","visitiez","visiterez"],2,"Au futur simple : vous visiterez."],
["check","Coche les formes au futur simple.",["je serai","tu as","nous irons","ils feront"],[0,2,3],"Serai, irons et feront sont au futur simple."],
["write","Rédige une phrase au futur avec « choisir ».","Demain, je choisirai un livre.","Au futur : infinitif choisir- + terminaison -ai."]
]],
"passe-simple":["Passé simple",[
["choice","Le héros ___ la porte. (ouvrir)",["ouvre","ouvrit","ouvrira"],1,"« Il ouvrit » est au passé simple."],
["check","Coche les formes au passé simple.",["il entra","nous chantâmes","tu entres","elles partirent"],[0,1,3],"« Il entra », « nous chantâmes » et « elles partirent » sont au passé simple."],
["write","Écris une courte phrase de récit au passé simple avec « soudain ».","Soudain, le chevalier surgit.","Le passé simple est fréquent dans les récits écrits."]
]],
"passe-compose":["Passé composé",[
["choice","Elles ___ une lettre. (écrire)",["ont écrit","sont écrit","avaient écrire"],0,"Écrire se conjugue avec avoir : elles ont écrit."],
["check","Coche les phrases correctement écrites.",["Elle est partie.","Ils ont fini.","Elles sont arrivées.","Nous sommes mangé."],[0,1,2],"Avec être, le participe passé s’accorde avec le sujet. On dit « nous avons mangé »."],
["write","Rédige une phrase au passé composé avec « nous » et « prendre ».","Nous avons pris le bus.","Prendre se conjugue avec avoir : nous avons pris."]
]],
"plus-que-parfait":["Plus-que-parfait",[
["choice","Quand elle est arrivée, nous ___ déjà ___. (partir)",["sommes / partis","avions / parti","étions / partis"],2,"Partir se conjugue avec être : nous étions partis."],
["check","Coche les formes au plus-que-parfait.",["j’avais compris","tu étais venu","ils auront fini","nous avions vu"],[0,1,3],"Avoir ou être à l’imparfait + participe passé."],
["write","Rédige une phrase montrant qu’une action était déjà terminée avant une autre action passée.","Quand le cours a commencé, j’avais déjà ouvert mon cahier.","« J’avais ouvert » exprime l’action antérieure."]
]],
imperatif:["Impératif présent",[
["choice","Quelle consigne convient à « vous » avec écouter ?",["Vous écoutez !","Écoutez !","Écouter !"],1,"À l’impératif, on ne met pas le pronom sujet : « Écoutez ! »"],
["check","Coche les formes à l’impératif.",["Finissons !","Tu prends !","Prenez !","Écoute !"],[0,2,3],"L’impératif se conjugue à tu, nous et vous, sans pronom sujet."],
["write","Écris deux consignes à l’impératif pour un camarade.","Lis la consigne. Puis réponds aux questions.","« Lis » et « réponds » donnent des consignes."]
]]
};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
function build(key,host){if(host.dataset.ready)return;host.dataset.ready="1";const [title,qs]=S[key],box=el("div","exercise-box"),h=el("h3","","✏️ Exercices – "+title),intro=el("p","exercise-intro","Fais les trois exercices puis corrige. Les phrases rédigées ne sont pas notées automatiquement : compare-les à l’exemple et vérifie la conjugaison."),form=el("div","exercise-list"),feedback=el("div","exercise-feedback");feedback.setAttribute("aria-live","polite");
qs.forEach((q,i)=>{const fs=el("fieldset","exercise-question"),legend=el("legend","",(i+1)+". "+q[1]);fs.append(legend);if(q[0]==="write"){const t=el("textarea","exercise-writing");t.rows=3;t.placeholder="Écris ta phrase ici…";t.setAttribute("aria-label",q[1]);fs.append(t)}else{const opts=el("div","exercise-options");q[2].forEach((v,j)=>{const label=el("label","exercise-option"),input=el("input");input.type=q[0]==="check"?"checkbox":"radio";input.name=key+"-"+i;input.value=j;label.append(input,document.createTextNode(" "+v));opts.append(label)});fs.append(opts)}form.append(fs)});
const actions=el("div","exercise-actions"),correct=el("button","exercise-correct","Corriger mes réponses"),reset=el("button","exercise-reset","Recommencer");correct.type=reset.type="button";actions.append(correct,reset);
correct.addEventListener("click",()=>{feedback.replaceChildren();let score=0;qs.forEach((q,i)=>{const out=el("div","exercise-result"),head=el("strong","","Exercice "+(i+1)+" : ");let ok=false;if(q[0]==="write"){const answer=form.querySelectorAll("textarea")[0].value.trim();ok=answer.split(/\\s+/).filter(Boolean).length>=2&&/[.!?]$/.test(answer);out.append(head,el("span",ok?"result-ok":"result-help",ok?"Phrase saisie : vérifie-la avec l’exemple.":"Écris une phrase complète avec une ponctuation finale."),el("p","","Exemple de réponse : "+q[2]))}else{const selected=Array.from(form.querySelectorAll('input[name="'+key+"-"+i+'"]:checked')).map(x=>+x.value).sort((a,b)=>a-b),expected=(Array.isArray(q[3])?q[3]:[q[3]]).slice().sort((a,b)=>a-b);ok=selected.length===expected.length&&selected.every((v,n)=>v===expected[n]);out.append(head,el("span",ok?"result-ok":"result-help",ok?"Bonne réponse !":"À revoir."));if(!ok)out.append(el("p","","Bonne réponse : "+expected.map(n=>q[2][n]).join(", ")+"."))}if(ok)score++;out.append(el("p","exercise-why",q[0]==="write"?q[3]:q[4]));feedback.append(out)});feedback.prepend(el("p","exercise-score","Résultat : "+score+" / 3. "+(score===3?"Excellent travail !":"Relis les corrections et réessaie.")))});
reset.addEventListener("click",()=>{form.querySelectorAll("input").forEach(x=>x.checked=false);form.querySelectorAll("textarea").forEach(x=>x.value="");feedback.replaceChildren()});box.append(h,intro,form,actions,feedback);host.append(box)}
document.querySelectorAll("[data-exercise]").forEach(button=>button.addEventListener("click",()=>{const key=button.dataset.exercise,host=document.getElementById("exercises-"+key);if(!host)return;build(key,host);host.hidden=!host.hidden;button.setAttribute("aria-expanded",String(!host.hidden));button.textContent=host.hidden?"✏️ Faire les exercices":"Masquer les exercices"}));
})();