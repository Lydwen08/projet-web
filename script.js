document.addEventListener("DOMContentLoaded", function () {
    // Menu déroulant (actif sur toutes les pages qui ont #menu-btn et #menu-list)
    const menuBtn = document.getElementById("menu-btn");
    const menuList = document.getElementById("menu-list");

    if (menuBtn && menuList) {
        menuBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            menuList.classList.toggle("cache");
        });

        document.addEventListener("click", function (event) {
            if (!menuList.classList.contains("cache") && !menuList.contains(event.target) && event.target !== menuBtn) {
                menuList.classList.add("cache");
            }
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

    // Logique Page 3 : illumination du lieu actif + retour carte si re-clic + chrono
    const listeLieuxCarteEl = document.getElementById("liste-lieux-carte");

    if (listeLieuxCarteEl) {
        const paramsPage3 = new URLSearchParams(window.location.search);
        const lieuActif = decodeURIComponent(paramsPage3.get("lieu") || "").trim().toLowerCase();
        const titrePageEl = document.getElementById("titre-page-lieu");
        const estAnglais = document.documentElement.lang === "en" || window.location.pathname.includes("-en.html");
        const urlCarte = new URL(estAnglais ? "index2-en.html" : "index2.html", window.location.href).href;

        const itemsLieu = listeLieuxCarteEl.querySelectorAll(".item-lieu");

        itemsLieu.forEach(function (item) {
            const slugLieu = (item.dataset.lieu || "").trim().toLowerCase();
            const lien = item.querySelector("a");

            if (lieuActif && slugLieu === lieuActif) {
                item.classList.add("actif");
                const titreItem = item.querySelector(".titre-lieu-item");
                if (titreItem && titrePageEl) {
                    titrePageEl.textContent = titreItem.textContent.trim();
                    document.title = "Horse Valley - " + titreItem.textContent.trim();
                }
            }

            if (lien) {
                lien.addEventListener("click", function (event) {
                    if (item.classList.contains("actif")) {
                        event.preventDefault();
                        event.stopPropagation();
                        window.location.assign(urlCarte);
                    }
                });
            }
        });

        const compteurEl = document.getElementById("compteur-event");
        if (compteurEl) {
            let secondesRestantes = 2 * 60 + 15;
            setInterval(function () {
                if (secondesRestantes > 0) {
                    secondesRestantes -= 1;
                } else {
                    secondesRestantes = 2 * 60 + 15;
                }
                const min = String(Math.floor(secondesRestantes / 60)).padStart(2, "0");
                const sec = String(secondesRestantes % 60).padStart(2, "0");
                compteurEl.textContent = min + ":" + sec;
            }, 1000);
        }
    }

    // Pop-up Dark Pattern (Page 3)
    const popupDark = document.getElementById("popup-dark");
    const btnOuvrirPiege = document.getElementById("btn-ouvrir-piege");

    if (popupDark) {
        const fermerPopup = document.getElementById("fermer-popup");
        const btnOuiPopup = document.getElementById("btn-oui-popup");
        const btnNonPopup = document.getElementById("btn-non-popup");
        const etapeChoix = document.getElementById("etape-choix");
        const formPiege = document.getElementById("form-piege");
        const messagePiege = document.getElementById("message-piege");
        const btnQuitterPiege = document.getElementById("btn-quitter-piege");
        const chronoPopup = document.getElementById("chrono-popup");

        function reinitialiserPopup() {
            if (etapeChoix) etapeChoix.classList.remove("cache");
            if (formPiege) {
                formPiege.classList.add("cache");
                formPiege.reset();
            }
            if (messagePiege) {
                messagePiege.textContent = "";
                messagePiege.classList.add("cache");
            }
            if (btnQuitterPiege) {
                btnQuitterPiege.classList.add("cache");
            }
        }

        function ouvrirPopup() {
            reinitialiserPopup();
            popupDark.classList.remove("cache");
        }

        function fermerLaPopup() {
            popupDark.classList.add("cache");
        }

        if (btnOuvrirPiege) {
            btnOuvrirPiege.addEventListener("click", ouvrirPopup);
        }

        setTimeout(ouvrirPopup, 2500);

        let secPopup = 45;
        setInterval(function () {
            if (!popupDark.classList.contains("cache") && secPopup > 0) {
                secPopup -= 1;
                const chronoActuel = document.getElementById("chrono-popup") || chronoPopup;
                if (chronoActuel) {
                    chronoActuel.textContent = "00:" + String(secPopup).padStart(2, "0");
                }
            }
        }, 1000);

        if (btnOuiPopup && etapeChoix && formPiege) {
            btnOuiPopup.addEventListener("click", function () {
                etapeChoix.classList.add("cache");
                formPiege.classList.remove("cache");
            });
        }

        if (formPiege && messagePiege) {
            formPiege.addEventListener("submit", function (event) {
                event.preventDefault();
                const langCourante = document.documentElement.lang === "en" ? "en" : "fr";
                messagePiege.textContent = langCourante === "en"
                    ? "Gotcha! That was a Dark Pattern: never share banking details under countdown pressure!"
                    : "Piégé ! C'était un Dark Pattern : ne donne jamais tes infos bancaires sous la pression d'un compte à rebours !";
                messagePiege.classList.remove("cache");
                if (btnQuitterPiege) {
                    btnQuitterPiege.classList.remove("cache");
                }
            });
        }

        if (btnQuitterPiege) btnQuitterPiege.addEventListener("click", fermerLaPopup);
        if (btnNonPopup) btnNonPopup.addEventListener("click", fermerLaPopup);
        if (fermerPopup) fermerPopup.addEventListener("click", fermerLaPopup);
    }

    // Sauvegarde de la langue + bascule vers la page -en.html ou .html correspondante
    const btnLangue = document.getElementById("btn-langue");

    if (btnLangue) {
        const langPageActuelle = (document.documentElement.lang === "en" || window.location.pathname.includes("-en.html"))
            ? "en"
            : "fr";

        btnLangue.dataset.lang = langPageActuelle;
        btnLangue.textContent = langPageActuelle === "fr" ? "EN" : "FR";

        try {
            localStorage.setItem("hv_lang", langPageActuelle);
        } catch (e) {}

        function obtenirUrlCibleLangue(nextLang) {
            const path = window.location.pathname;
            const fileName = path.split("/").pop() || "index.html";
            const search = window.location.search || "";

            if (nextLang === "en") {
                if (fileName.endsWith("-en.html")) return fileName + search;
                const cibleEn = fileName.replace(/\.html$/i, "-en.html");
                return (cibleEn === fileName ? "index-en.html" : cibleEn) + search;
            } else {
                const cibleFr = fileName.replace(/-en\.html$/i, ".html");
                return (cibleFr === fileName ? "index.html" : cibleFr) + search;
            }
        }

        btnLangue.addEventListener("click", function () {
            const nextLang = btnLangue.dataset.lang === "fr" ? "en" : "fr";
            try {
                localStorage.setItem("hv_lang", nextLang);
            } catch (e) {}
            window.location.assign(obtenirUrlCibleLangue(nextLang));
        });
    }
});

