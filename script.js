document.addEventListener("DOMContentLoaded", () => {
    const formulaireConnexion = document.querySelector("[data-formulaire-connexion]");
    if (formulaireConnexion) {
        const courriel = formulaireConnexion.querySelector("#courriel");
        const motDePasse = formulaireConnexion.querySelector("#mot-de-passe");
        const resultat = formulaireConnexion.querySelector("[data-resultat-connexion]");

        const actualiserErreur = (champ, identifiantErreur) => {
            const message = formulaireConnexion.querySelector(`#${identifiantErreur}`);
            const invalide = !champ.validity.valid;
            champ.classList.toggle("champ-invalide", invalide);
            champ.setAttribute("aria-invalid", String(invalide));
            champ.setAttribute("aria-describedby", identifiantErreur);
            message.hidden = !invalide;
            return invalide;
        };

        [courriel, motDePasse].forEach((champ) => {
            champ.addEventListener("input", () => {
                if (champ === courriel) {
                    actualiserErreur(courriel, "erreur-courriel");
                } else {
                    actualiserErreur(motDePasse, "erreur-mot-de-passe");
                }
                resultat.hidden = true;
            });
        });

        formulaireConnexion.addEventListener("submit", (evenement) => {
            evenement.preventDefault();
            const courrielInvalide = actualiserErreur(courriel, "erreur-courriel");
            const motDePasseInvalide = actualiserErreur(motDePasse, "erreur-mot-de-passe");
            if (courrielInvalide || motDePasseInvalide) {
                (courrielInvalide ? courriel : motDePasse).focus();
                return;
            }
            resultat.hidden = false;
        });
    }

    const casesMotDePasse = document.querySelectorAll('[data-afficher-mot-de-passe="mot-de-passe"]');
    const champMotDePasse = document.getElementById("mot-de-passe");

    if (champMotDePasse && casesMotDePasse.length) {
        const actualiserVisibilite = (visible) => {
            champMotDePasse.type = visible ? "text" : "password";
            casesMotDePasse.forEach((element) => {
                if (element.type === "checkbox") {
                    element.checked = visible;
                } else {
                    element.setAttribute("aria-pressed", String(visible));
                    element.setAttribute("aria-label", visible ? "Masquer le mot de passe" : "Afficher le mot de passe");
                    const icone = element.querySelector("img");
                    if (icone) {
                        icone.src = visible ? "images/eye.svg" : "images/eye-off.svg";
                    }
                }
            });
        };

        casesMotDePasse.forEach((element) => {
            element.addEventListener("click", () => {
                actualiserVisibilite(element.type === "checkbox" ? element.checked : champMotDePasse.type === "password");
            });
            if (element.type === "checkbox") {
                element.addEventListener("change", () => actualiserVisibilite(element.checked));
            }
        });
    }

    document.querySelectorAll(".action-edition").forEach((bouton) => {
        bouton.addEventListener("click", () => {
            const champ = bouton.parentElement.querySelector("input");
            if (champ) {
                champ.readOnly = false;
                champ.focus();
            }
        });
    });

    const choixRestrictions = document.querySelectorAll('input[name="restrictions"]');
    const cleRestrictions = "restrictions-recettes";
    const restrictionsEnregistrees = localStorage.getItem(cleRestrictions);
    const filtreVisiteur = document.querySelector("[data-formulaire-filtre]");
    const restrictionsParDefaut = filtreVisiteur ? [] : ["Végan", "Sans lactose"];
    const restrictionsActives = restrictionsEnregistrees === null
        ? restrictionsParDefaut
        : restrictionsEnregistrees.split("|").filter(Boolean);

    choixRestrictions.forEach((caseRestriction) => {
        caseRestriction.checked = restrictionsActives.includes(caseRestriction.value);
    });

    const listeRestrictions = document.querySelector("[data-liste-restrictions]");
    if (listeRestrictions) {
        restrictionsActives.forEach((restriction) => {
            const element = document.createElement("li");
            element.textContent = restriction;
            listeRestrictions.append(element);
        });
    }

    const formulaireRestrictions = document.querySelector("[data-formulaire-restrictions]");
    if (formulaireRestrictions) {
        formulaireRestrictions.addEventListener("submit", (evenement) => {
            evenement.preventDefault();
            const selection = Array.from(formulaireRestrictions.querySelectorAll('input[name="restrictions"]:checked'))
                .map((caseRestriction) => caseRestriction.value);
            localStorage.setItem(cleRestrictions, selection.join("|"));
            window.location.href = formulaireRestrictions.dataset.destination || "restrictions.html";
        });
    }

    const cleSport = "objectif-sportif-recettes";
    const objectifEnregistre = localStorage.getItem(cleSport) || "Prise de masse";
    const caloriesEnregistrees = localStorage.getItem("calories-recettes") || "700";
    const proteinesEnregistrees = localStorage.getItem("proteines-recettes") || "";
    document.querySelectorAll("[data-objectif-affiche]").forEach((element) => {
        element.textContent = objectifEnregistre;
    });
    document.querySelectorAll("[data-calories-affiche]").forEach((element) => {
        element.textContent = `${caloriesEnregistrees} kcal`;
    });

    const formulaireSport = document.querySelector("[data-formulaire-sport]");
    if (formulaireSport) {
        const choixObjectif = Array.from(formulaireSport.querySelectorAll('input[name="objectif"]'))
            .find((element) => element.value === objectifEnregistre);
        if (choixObjectif) {
            choixObjectif.checked = true;
        }
        formulaireSport.querySelector("#calories").value = caloriesEnregistrees;
        formulaireSport.querySelector("#proteines").value = proteinesEnregistrees;
        formulaireSport.addEventListener("submit", (evenement) => {
            evenement.preventDefault();
            const selection = formulaireSport.querySelector('input[name="objectif"]:checked');
            if (selection) {
                localStorage.setItem(cleSport, selection.value);
            }
            localStorage.setItem("calories-recettes", formulaireSport.querySelector("#calories").value);
            localStorage.setItem("proteines-recettes", formulaireSport.querySelector("#proteines").value);
            window.location.href = "continuer-sport.html";
        });
    }

    const origineRecette = new URLSearchParams(window.location.search).get("origine");
    if (document.querySelector("[data-retour-recettes]")) {
        const origineSport = origineRecette === "sport";
        const pageRecettes = origineSport ? "recettes-sport.html" : "recettes-restrictions.html";
        document.querySelector("[data-retour-recettes]").href = pageRecettes;
        const lienRestrictions = document.querySelector('.navigation-principale a[href="restrictions.html"]');
        const lienSport = document.querySelector('.navigation-principale a[href="sport.html"]');
        if (origineSport && lienRestrictions && lienSport) {
            lienRestrictions.classList.remove("navigation-selectionnee");
            lienRestrictions.removeAttribute("aria-current");
            lienSport.classList.add("navigation-selectionnee");
            lienSport.setAttribute("aria-current", "location");
        }
    }
});
