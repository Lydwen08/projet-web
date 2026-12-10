// Menu déroulant (actif sur toutes les pages qui ont #menu-btn et #menu-list)
const menuBtn = document.getElementById("menu-btn");
const menuList = document.getElementById("menu-list");

if (menuBtn && menuList) {
    menuBtn.addEventListener("click", function () {
        menuList.classList.toggle("cache");
    });
}

// Changement de robe du cheval (actif uniquement sur la page 1 où se trouve #btn-robe)
const btnRobe = document.getElementById("btn-robe");

if (btnRobe) {
    const stopRobeHaut = document.getElementById("stop-robe-haut");
    const stopRobeMilieu = document.getElementById("stop-robe-milieu");
    const stopRobeBas = document.getElementById("stop-robe-bas");
    const stopFacetteHaut = document.getElementById("stop-facette-haut");
    const stopFacetteBas = document.getElementById("stop-facette-bas");

    const partiesClaires = document.querySelectorAll(".partie-robe-claire");
    const partiesCrin = document.querySelectorAll(".partie-crin");
    const partiesCrinFonce = document.querySelectorAll(".partie-crin-fonce");
    const partiesBasJambe = document.querySelectorAll(".partie-bas-jambe");
    const partiesSabot = document.querySelectorAll(".partie-sabot");

    const robes = [
        {
            nom: "Dorée (Palomino)",
            haut: "#ffd426",
            milieu: "#f39c12",
            bas: "#6e3b14",
            facetteHaut: "#ffe055",
            facetteBas: "#d67e08",
            claire: "#ffd93b",
            crin: "#4a2511",
            crinFonce: "#3a1c0c",
            basJambe: "#5a3216",
            sabot: "#3a1c0c"
        },
        {
            nom: "Blanche (Licorne)",
            haut: "#ffffff",
            milieu: "#dfe6e9",
            bas: "#b2bec3",
            facetteHaut: "#ffffff",
            facetteBas: "#cfd8dc",
            claire: "#ffffff",
            crin: "#a29bfe",
            crinFonce: "#6c5ce7",
            basJambe: "#b2bec3",
            sabot: "#636e72"
        },
        {
            nom: "Noire (Frison)",
            haut: "#4b4b4b",
            milieu: "#2f3542",
            bas: "#1e272e",
            facetteHaut: "#57606f",
            facetteBas: "#2f3542",
            claire: "#636e72",
            crin: "#1e272e",
            crinFonce: "#0f1419",
            basJambe: "#1e272e",
            sabot: "#0f1419"
        },
        {
            nom: "Brune (Bai)",
            haut: "#b35927",
            milieu: "#8c3b14",
            bas: "#3d1807",
            facetteHaut: "#c96a34",
            facetteBas: "#752e0d",
            claire: "#d4753f",
            crin: "#2b1206",
            crinFonce: "#1a0a03",
            basJambe: "#3d1807",
            sabot: "#1a0a03"
        },
        {
            nom: "Rose Bonbon",
            haut: "#ff9ff3",
            milieu: "#f368e0",
            bas: "#b33771",
            facetteHaut: "#ffb8f6",
            facetteBas: "#e056fd",
            claire: "#ffc8f8",
            crin: "#ff6b81",
            crinFonce: "#ee5253",
            basJambe: "#c44569",
            sabot: "#574b90"
        }
    ];

    let indexRobe = 0;

    btnRobe.addEventListener("click", function () {
        indexRobe = (indexRobe + 1) % robes.length;
        const robe = robes[indexRobe];

        if (stopRobeHaut) stopRobeHaut.setAttribute("stop-color", robe.haut);
        if (stopRobeMilieu) stopRobeMilieu.setAttribute("stop-color", robe.milieu);
        if (stopRobeBas) stopRobeBas.setAttribute("stop-color", robe.bas);
        if (stopFacetteHaut) stopFacetteHaut.setAttribute("stop-color", robe.facetteHaut);
        if (stopFacetteBas) stopFacetteBas.setAttribute("stop-color", robe.facetteBas);

        partiesClaires.forEach(function (el) {
            el.setAttribute("fill", robe.claire);
        });
        partiesCrin.forEach(function (el) {
            el.setAttribute("fill", robe.crin);
        });
        partiesCrinFonce.forEach(function (el) {
            el.setAttribute("fill", robe.crinFonce);
        });
        partiesBasJambe.forEach(function (el) {
            el.setAttribute("fill", robe.basJambe);
        });
        partiesSabot.forEach(function (el) {
            el.setAttribute("fill", robe.sabot);
        });
    });
}


/* Logique Page 3 : affichage selon ?lieu=... + chrono événement */
const listePointsLieuEl = document.getElementById("liste-points-lieu");

if (listePointsLieuEl) {
    const lieuxHorseValley = {
        boutique: {
            titre: "Boutique",
            description: "Point de passage clé pour équiper ton cheval et préparer tes sorties sur l'île.",
            points: [
                "Permet d'acheter du matériel et des accessoires pour ta monture.",
                "Utile avant de partir en entraînement, en course ou en exploration.",
                "À vérifier régulièrement pour optimiser ton équipement."
            ]
        },
        reproduction: {
            titre: "Reproduction",
            description: "Zone dédiée à l'élevage et à la recherche de nouvelles robes chez tes chevaux.",
            points: [
                "Permet de faire évoluer ton écurie et de varier les apparences.",
                "Idéal pour collectionner des robes rares ou originales.",
                "Complète bien l'exploration et les découvertes sur l'île."
            ]
        },
        entrainements: {
            titre: "Zone d'entrainements",
            description: "L'espace central pour faire progresser ton cheval sur les différents exercices.",
            points: [
                "Saut d'obstacles (Hurdles) et course de barils (Barrels).",
                "Rond de longe (Round Pens) et slalom de piquets (Poles).",
                "Améliore la vitesse, l'agilité et l'obéissance."
            ]
        },
        sorciere: {
            titre: "Sorcière",
            description: "Un endroit mystérieux de la carte lié aux secrets et ambiances particulières.",
            points: [
                "Ambiance plus étrange et secrète que le reste de l'île.",
                "Bon endroit à fouiller pour repérer des détails cachés.",
                "S'accorde bien avec l'univers des chevaux magiques."
            ]
        },
        mine: {
            titre: "Mine",
            description: "Zone rocheuse où l'on peut chercher des minerais et ressources utiles.",
            points: [
                "Située près des reliefs et des zones rocheuses de la carte.",
                "Permet de récupérer des minerais rares et des récompenses.",
                "Pratique pour faire progresser son équipement ou son stock."
            ]
        },
        course: {
            titre: "Course",
            description: "La piste dédiée à la vitesse et à la maîtrise du cheval en mouvement.",
            points: [
                "Permet de tester la rapidité et l'endurance de ton cheval.",
                "Demande de bien gérer les trajectoires et les virages.",
                "Idéal pour mettre à l'épreuve les races les plus vives."
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const cleLieu = (params.get("lieu") || "").toLowerCase();
    const donneesLieu = lieuxHorseValley[cleLieu];

    const nomLieuEl = document.getElementById("nom-lieu");
    const descriptionLieuEl = document.getElementById("description-lieu");
    const titrePageEl = document.getElementById("titre-page-lieu");

    if (donneesLieu) {
        document.title = `Horse Valley - ${donneesLieu.titre}`;
        if (titrePageEl) titrePageEl.textContent = donneesLieu.titre;
        if (nomLieuEl) nomLieuEl.textContent = donneesLieu.titre;
        if (descriptionLieuEl) descriptionLieuEl.textContent = donneesLieu.description;

        listePointsLieuEl.innerHTML = "";
        donneesLieu.points.forEach((textePoint) => {
            const li = document.createElement("li");
            li.textContent = textePoint;
            listePointsLieuEl.appendChild(li);
        });
    }

    const compteurEl = document.getElementById("compteur-event");
    if (compteurEl) {
        let secondesRestantes = 4 * 60 + 59;
        setInterval(() => {
            if (secondesRestantes > 0) {
                secondesRestantes -= 1;
            }
            const min = String(Math.floor(secondesRestantes / 60)).padStart(2, "0");
            const sec = String(secondesRestantes % 60).padStart(2, "0");
            compteurEl.textContent = `${min}:${sec}`;
        }, 1000);
    }
}
