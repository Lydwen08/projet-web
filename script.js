document.addEventListener("DOMContentLoaded", function () {
    // # Fonctions utilitaires partagées : détection de langue, formatage du temps et coloration SVG
    function getLangueCourante() {
        return (document.documentElement.lang === "en" || window.location.pathname.includes("-en.html"))
            ? "en"
            : "fr";
    }

    function formaterTemps(totalSecondes) {
        const min = String(Math.floor(totalSecondes / 60)).padStart(2, "0");
        const sec = String(totalSecondes % 60).padStart(2, "0");
        return min + ":" + sec;
    }

    function appliquerCouleur(selecteur, couleur) {
        document.querySelectorAll(selecteur).forEach(function (el) {
            el.setAttribute("fill", couleur);
        });
    }

    // # Bloc 1 : Menu déroulant — ouvre/ferme le menu au clic et le referme si on clique ailleurs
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

    // # Bloc 2 : Changement de robe du cheval SVG (Page 1) — fait défiler 5 robes et met à jour dégradés et zones SVG
    const btnRobe = document.getElementById("btn-robe");

    if (btnRobe) {
        const stops = {
            haut: document.getElementById("stop-robe-haut"),
            milieu: document.getElementById("stop-robe-milieu"),
            bas: document.getElementById("stop-robe-bas"),
            facetteHaut: document.getElementById("stop-facette-haut"),
            facetteBas: document.getElementById("stop-facette-bas")
        };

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

            if (stops.haut) stops.haut.setAttribute("stop-color", robe.haut);
            if (stops.milieu) stops.milieu.setAttribute("stop-color", robe.milieu);
            if (stops.bas) stops.bas.setAttribute("stop-color", robe.bas);
            if (stops.facetteHaut) stops.facetteHaut.setAttribute("stop-color", robe.facetteHaut);
            if (stops.facetteBas) stops.facetteBas.setAttribute("stop-color", robe.facetteBas);

            appliquerCouleur(".partie-robe-claire", robe.claire);
            appliquerCouleur(".partie-crin", robe.crin);
            appliquerCouleur(".partie-crin-fonce", robe.crinFonce);
            appliquerCouleur(".partie-bas-jambe", robe.basJambe);
            appliquerCouleur(".partie-sabot", robe.sabot);
        });
    }

    // # Bloc 3 : Lieux Page 3 — met en avant le lieu de l'URL, renvoie vers la carte au re-clic et gère le compteur éventuel
    const listeLieuxCarteEl = document.getElementById("liste-lieux-carte");

    if (listeLieuxCarteEl) {
        const paramsPage3 = new URLSearchParams(window.location.search);
        const lieuActif = decodeURIComponent(paramsPage3.get("lieu") || "").trim().toLowerCase();
        const titrePageEl = document.getElementById("titre-page-lieu");
        const urlCarte = new URL(getLangueCourante() === "en" ? "index2-en.html" : "index2.html", window.location.href).href;

        listeLieuxCarteEl.querySelectorAll(".item-lieu").forEach(function (item) {
            const slugLieu = (item.dataset.lieu || "").trim().toLowerCase();
            const lien = item.querySelector("a");

            if (lieuActif && slugLieu === lieuActif) {
                item.classList.add("actif");
                const titreItem = item.querySelector(".titre-lieu-item");
                if (titreItem && titrePageEl) {
                    const texteLieu = titreItem.textContent.trim();
                    titrePageEl.textContent = texteLieu;
                    document.title = "Horse Valley - " + texteLieu;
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
            const dureeInitiale = 2 * 60 + 15;
            let secondesRestantes = dureeInitiale;
            setInterval(function () {
                secondesRestantes = secondesRestantes > 0 ? secondesRestantes - 1 : dureeInitiale;
                compteurEl.textContent = formaterTemps(secondesRestantes);
            }, 1000);
        }
    }

    // # Bloc 4 : Pop-up parodique Dark Pattern (Page 3) — ouverture différée, chrono, faux formulaire, message pédagogique et fermeture
    const popupDark = document.getElementById("popup-dark");

    if (popupDark) {
        const btnOuvrirPiege = document.getElementById("btn-ouvrir-piege");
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
                if (chronoPopup) {
                    chronoPopup.textContent = formaterTemps(secPopup);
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
                messagePiege.textContent = getLangueCourante() === "en"
                    ? "Gotcha! That was a Dark Pattern: never share banking details under countdown pressure!"
                    : "Piégé ! C'était un Dark Pattern : ne donne jamais tes infos bancaires sous la pression d'un compte à rebours !";
                messagePiege.classList.remove("cache");
                if (btnQuitterPiege) {
                    btnQuitterPiege.classList.remove("cache");
                }
            });
        }

        [btnQuitterPiege, btnNonPopup, fermerPopup].forEach(function (btn) {
            if (btn) btn.addEventListener("click", fermerLaPopup);
        });
    }

    // # Bloc 5 : Sélecteur de langue FR / EN — enregistre la préférence et redirige vers la page FR ou EN équivalente
    const btnLangue = document.getElementById("btn-langue");

    if (btnLangue) {
        const langPageActuelle = getLangueCourante();
        btnLangue.dataset.lang = langPageActuelle;
        btnLangue.textContent = langPageActuelle === "fr" ? "EN" : "FR";

        try {
            localStorage.setItem("hv_lang", langPageActuelle);
        } catch (e) {}

        function obtenirUrlCibleLangue(nextLang) {
            const fileName = window.location.pathname.split("/").pop() || "index.html";
            const search = window.location.search || "";

            if (nextLang === "en") {
                if (fileName.endsWith("-en.html")) return fileName + search;
                const cibleEn = fileName.replace(/\.html$/i, "-en.html");
                return (cibleEn === fileName ? "index-en.html" : cibleEn) + search;
            }

            const cibleFr = fileName.replace(/-en\.html$/i, ".html");
            return (cibleFr === fileName ? "index.html" : cibleFr) + search;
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
