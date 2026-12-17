// Répertoire de vocabulaire : les mots sont triés automatiquement.
// Les propositions acceptées par les filtres sont publiées immédiatement.
    // Format : { word: "mot", nature: "nom", definition: "sens du mot", example: "phrase d'exemple" }
    const vocabulary = [
      { word: "acariâtre", definition: "Qui a un caractère désagréable et se montre souvent de mauvaise humeur." },
      { word: "affliction", definition: "Grande tristesse ou profonde peine causée par un malheur ou une épreuve." },
      { word: "alambiqué", definition: "Qui est compliqué, recherché ou inutilement difficile à comprendre, notamment en parlant d’un raisonnement ou d’une phrase." },
      { word: "faire du zèle", definition: "En faire plus que ce qui est demandé, parfois pour se faire remarquer." },
      { word: "facétieux", definition: "Qui aime faire des plaisanteries et des petites farces ; espiègle." },
      { word: "fourbe", definition: "Qui trompe les autres avec ruse et dissimulation ; déloyal." },
      { word: "fluet", definition: "Très mince, frêle ou de faible épaisseur ; se dit aussi d’une voix peu forte." },
      { word: "glaner", definition: "Ramasser dans un champ ce qui reste après la récolte ; recueillir des informations ou des idées çà et là." },
      { word: "harassant", definition: "Qui provoque une très grande fatigue." },
      { word: "irascible", definition: "Qui se met facilement en colère ; qui a un caractère colérique." },
      { word: "perfide", definition: "Qui trompe ou cherche à nuire en cachant ses véritables intentions." },
      { word: "sournois", definition: "Qui agit en cachette, de façon dissimulée, souvent pour tromper." },
      { word: "vigoureux", definition: "Qui a beaucoup de force, d’énergie ou de vigueur ; robuste et plein de vitalité." },
      { word: "écueil", definition: "Obstacle ou difficulté qui risque de faire échouer une action ou un projet." }
    ];

    const SUPABASE_URL = "https://okevhmzimpnwbxlcmeve.supabase.co";
    const SUPABASE_KEY = "sb_publishable_qcjP0tVFFg0zsKYs1r6jDg_w38gtiVy";
    const PAGE_SIZE = 12;
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const search = document.querySelector("#search");
    const letters = document.querySelector("#letters");
    const results = document.querySelector("#results");
    const count = document.querySelector("#count");
    const resultsSummary = document.querySelector("#results-summary");
    const previous = document.querySelector("#previous");
    const next = document.querySelector("#next");
    const pageStatus = document.querySelector("#page-status");
    const definition = document.querySelector("#definition");
    let activeLetter = "";
    let currentPage = 1;

    const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr-FR");
    const wordPattern = /^[\p{L}][\p{L}\p{M} ’'-]*$/u;
    const blockedTerms = new Set(["merde","putain","connard","connasse","salope","encule","enculer","nique","niquer","fdp","ntm","batard","batarde","bougnoule","gouine","tapette"]);
    const blockedPhrases = ["va te faire foutre","ferme ta gueule","sale race"];
    function containsBlockedContent(value) {
      const original = String(value ?? "");
      const cleaned = original.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[013457@$]/g,c=>({"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s"})[c]).replace(/[^a-z0-9]+/g," ").trim();
      const tokens = new Set(cleaned.split(/\s+/).filter(Boolean));
      const compactTokens = new Set(original.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[013457@$]/g,c=>({"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s"})[c]).replace(/[^a-z0-9\s]/g,"").split(/\s+/).filter(Boolean));
      return Array.from(blockedTerms).some(term=>tokens.has(term) || compactTokens.has(term)) || blockedPhrases.some(phrase=>cleaned.includes(phrase)) || /(https?:\/\/|www\.|<\s*script|<\/?\s*[a-z][^>]*>|javascript:|data:text\/html)/i.test(original);
    }
    const fetchWithTimeout = (url, options = {}, timeoutMs = 10000) => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), timeoutMs);
      return fetch(url, { ...options, signal: controller.signal }).finally(() => window.clearTimeout(timer));
    };
    const sortedWords = () => [...vocabulary].sort((a,b) => a.word.localeCompare(b.word, "fr", { sensitivity:"base" }));

    function getFilteredWords() {
      const query = normalize(search.value.trim());
      return sortedWords().filter(item => {
        const first = normalize(item.word[0] || "").toUpperCase();
        const matchesLetter = !activeLetter || first === activeLetter;
        const searchable = normalize([item.word,item.definition].filter(Boolean).join(" "));
        return matchesLetter && (!query || searchable.includes(query));
      });
    }

    function renderLetters() {
      letters.replaceChildren();
      const availableLetters = new Set(sortedWords().map(item => normalize(item.word[0] || "").toUpperCase()));
      const choices = [{label:"Tout",value:""}, ...alphabet.map(letter => ({label:letter,value:letter}))];
      choices.forEach(choice => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice.label;
        button.classList.toggle("active", activeLetter === choice.value);
        button.setAttribute("aria-pressed", String(activeLetter === choice.value));
        button.disabled = Boolean(choice.value) && !availableLetters.has(choice.value);
        button.title = button.disabled ? "Aucun mot pour cette lettre pour le moment" : "Afficher les mots en " + (choice.value || "toutes lettres");
        button.addEventListener("click", () => { activeLetter = choice.value; currentPage = 1; render(); });
        letters.append(button);
      });
    }

    function showDefinition(item) {
      document.querySelector("#definition-word").textContent = item.word;
      document.querySelector("#definition-text").textContent = item.definition || "Définition à compléter.";
      definition.classList.add("show");
      definition.scrollIntoView({behavior:"smooth",block:"nearest"});
    }

    function render() {
      renderLetters();
      const filtered = getFilteredWords();
      const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
      currentPage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));
      count.textContent = vocabulary.length + (vocabulary.length > 1 ? " mots" : " mot");
      results.replaceChildren();
      definition.classList.remove("show");
      resultsSummary.textContent = filtered.length ? "Affichage de " + ((currentPage - 1) * PAGE_SIZE + 1) + " à " + Math.min(currentPage * PAGE_SIZE, filtered.length) + " sur " + filtered.length + " résultat(s)" : "";

      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "empty";
        const icon = document.createElement("div");
        icon.className = "empty-icon";
        icon.textContent = vocabulary.length ? "⌕" : "Aa";
        const title = document.createElement("strong");
        title.textContent = vocabulary.length ? "Aucun mot trouvé" : "Ton répertoire est prêt à être rempli";
        const message = document.createElement("span");
        message.textContent = vocabulary.length
          ? "Essaie une autre recherche ou sélectionne une autre lettre."
          : "Il n’y a pas encore de mots dans cette rubrique. Utilise le bouton « Ajouter un mot » pour commencer.";
        empty.append(icon,title,message);
        if (vocabulary.length && (search.value.trim() || activeLetter)) {
          const reset = document.createElement("button");
          reset.type = "button";
          reset.className = "page-btn";
          reset.style.marginTop = "16px";
          reset.textContent = "Effacer les filtres";
          reset.addEventListener("click", () => { search.value = ""; activeLetter = ""; currentPage = 1; render(); });
          empty.append(reset);
        }
        results.append(empty);
      } else {
        const start = (currentPage - 1) * PAGE_SIZE;
        const pageWords = filtered.slice(start, start + PAGE_SIZE);
        const groups = new Map();
        pageWords.forEach(item => {
          const key = normalize(item.word[0] || "#").toUpperCase();
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(item);
        });
        groups.forEach((items, letter) => {
          const heading = document.createElement("h3");
          heading.className = "section-title";
          heading.textContent = letter;
          results.append(heading);
          const list = document.createElement("div");
          list.className = "word-list";
          items.forEach(item => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "word";
            const title = document.createElement("strong");
            title.textContent = item.word;
            button.append(title);
            button.addEventListener("click", () => showDefinition(item));
            list.append(button);
          });
          results.append(list);
        });
      }

      pageStatus.textContent = totalPages ? "Page " + currentPage + " / " + totalPages : "Page 0 / 0";
      previous.disabled = currentPage <= 1 || totalPages === 0;
      next.disabled = currentPage >= totalPages || totalPages === 0;
    }

    function changePage(delta) {
      const totalPages = Math.ceil(getFilteredWords().length / PAGE_SIZE);
      const target = currentPage + delta;
      if (target < 1 || target > totalPages) return;
      currentPage = target;
      render();
      document.querySelector("#results-summary").scrollIntoView({behavior:"smooth",block:"start"});
    }
    previous.addEventListener("click", () => changePage(-1));
    next.addEventListener("click", () => changePage(1));
    search.addEventListener("input", () => { currentPage = 1; render(); });
    document.querySelector("#close-definition").addEventListener("click", () => definition.classList.remove("show"));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        definition.classList.remove("show");
        addWordForm.hidden = true;
        addWordToggle.setAttribute("aria-expanded", "false");
      }
    });

    const addWordToggle = document.querySelector("#toggle-add-word");
    const addWordForm = document.querySelector("#add-word-form");
    const addWordStatus = document.querySelector("#add-word-status");
    const sharedWordsStatus = document.querySelector("#shared-words-status");
    const submitNewWord = document.querySelector("#submit-new-word");
    const addWordNote = document.querySelector(".add-word-note");
    if (addWordNote) addWordNote.textContent = "Le mot est enregistré et publié immédiatement après vérification automatique. Les contenus malveillants, insultes, liens et codes sont refusés.";

    addWordToggle.addEventListener("click", () => {
      addWordForm.hidden = !addWordForm.hidden;
      addWordToggle.setAttribute("aria-expanded", String(!addWordForm.hidden));
      if (!addWordForm.hidden) document.querySelector("#new-word").focus();
    });
    document.querySelector("#cancel-add-word").addEventListener("click", () => {
      addWordForm.reset();
      addWordForm.hidden = true;
      addWordToggle.setAttribute("aria-expanded", "false");
      addWordStatus.textContent = "";
      addWordStatus.classList.remove("error");
    });

    async function loadSharedWords() {
      try {
        const response = await fetchWithTimeout(SUPABASE_URL + "/rest/v1/vocabulary_words?select=word,definition&approved=eq.true&order=word.asc", {
          headers: { apikey: SUPABASE_KEY, Accept: "application/json" },
          cache: "no-store"
        });
        if (!response.ok) throw new Error("Chargement impossible");
        const sharedWords = await response.json();
        if (!Array.isArray(sharedWords)) throw new Error("Réponse invalide");
        sharedWords.forEach(item => {
          if (!item || typeof item.word !== "string" || typeof item.definition !== "string") return;
          const key = normalize(item.word);
          if (!vocabulary.some(existing => normalize(existing.word) === key)) {
            vocabulary.push({ word: item.word, definition: item.definition });
          }
        });
        vocabulary.sort((a,b) => a.word.localeCompare(b.word, "fr", { sensitivity:"base" }));
        render();
      } catch (error) {
        sharedWordsStatus.textContent = "Impossible de charger les mots partagés pour le moment. Le répertoire local reste disponible.";
        sharedWordsStatus.classList.add("error");
      }
    }

    addWordForm.addEventListener("submit", async event => {
      event.preventDefault();
      const word = document.querySelector("#new-word").value.trim();
      const wordDefinition = document.querySelector("#new-definition").value.trim();
      addWordStatus.classList.remove("error");

      if (!word || !wordDefinition) {
        addWordStatus.textContent = "Complète les deux champs avant d’envoyer.";
        addWordStatus.classList.add("error");
        return;
      }
      if (!wordPattern.test(word) || word.length > 80) {
        addWordStatus.textContent = "Le mot doit commencer par une lettre et ne contenir que des lettres, espaces, apostrophes ou traits d’union (80 caractères maximum).";
        addWordStatus.classList.add("error");
        return;
      }
      if (containsBlockedContent(word) || containsBlockedContent(wordDefinition)) {
        addWordStatus.textContent = "Cette proposition contient un terme ou un contenu interdit. Modifie le mot ou sa définition.";
        addWordStatus.classList.add("error");
        return;
      }
      if (wordDefinition.length > 400) {
        addWordStatus.textContent = "La définition est trop longue (400 caractères maximum).";
        addWordStatus.classList.add("error");
        return;
      }
      if (vocabulary.some(item => normalize(item.word) === normalize(word))) {
        addWordStatus.textContent = "Ce mot existe déjà dans le répertoire.";
        addWordStatus.classList.add("error");
        return;
      }

      submitNewWord.disabled = true;
      submitNewWord.textContent = "Enregistrement…";
      addWordStatus.textContent = "Envoi de ta proposition…";
      try {
        const response = await fetchWithTimeout(SUPABASE_URL + "/rest/v1/vocabulary_words", {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
            Prefer: "return=minimal"
          },
          body: JSON.stringify({ word, definition: wordDefinition, approved: true })
        });
        if (response.status === 409) {
          throw new Error("Ce mot existe déjà ou a déjà été proposé.");
        }
        if (!response.ok) {
          if (response.status === 400) throw new Error("Cette proposition contient peut-être un terme interdit ou une donnée invalide. Vérifie le mot et sa définition.");
          if (response.status === 429) throw new Error("Trop de demandes pour le moment. Réessaie plus tard.");
          throw new Error("L’envoi n’a pas fonctionné. Réessaie dans un instant.");
        }

        addWordForm.reset();
        vocabulary.push({ word, definition: wordDefinition });
        vocabulary.sort((a,b) => a.word.localeCompare(b.word, "fr", { sensitivity:"base" }));
        currentPage = 1;
        activeLetter = "";
        search.value = "";
        render();
        addWordStatus.textContent = "Mot enregistré et publié immédiatement ! 🍌";
        addWordForm.hidden = false;
        addWordToggle.setAttribute("aria-expanded", "true");
      } catch (error) {
        addWordStatus.textContent = error.name === "AbortError"
          ? "La demande a pris trop de temps. Vérifie ta connexion puis réessaie."
          : (error.message || "Une erreur est survenue. Réessaie.");
        addWordStatus.classList.add("error");
      } finally {
        submitNewWord.disabled = false;
        submitNewWord.textContent = "Enregistrer le mot";
      }
    });

    render();
    loadSharedWords();
