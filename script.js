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
        const urlCarteIndex2 = new URL("index2.html", window.location.href).href;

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
                        window.location.assign(urlCarteIndex2);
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

    // Traduction FR / EN sur toutes les pages (sauvegardée dans localStorage)
    const btnLangue = document.getElementById("btn-langue");

    if (btnLangue) {
        const traductions = {
            fr: {
                bouton: "EN",
                htmlLang: "fr",
                menuBtn: "Menu",
                menuItems: [
                    "Page 1 (Accueil)",
                    "Page 2 (Carte & Races)",
                    "Page 3 (Lieux)"
                ],
                menuItemsCourts: [
                    "Page 1",
                    "Page 2",
                    "Page 3"
                ],
                page1TitreOnglet: "Horse Valley - Accueil",
                page1AriaSvg: "Cheval low-poly Horse Valley",
                btnRobe: "Changer la robe du cheval",
                page2TitreOnglet: "Horse Valley - Races, Carte & Astuces",
                page2H1: "Explorer Horse Valley",
                titreListeChevaux: "Liste des Chevaux",
                entetesChevaux: ["Race", "Dans le jeu", "Dans la vraie vie", "Aperçu"],
                voirImage: "Voir image",
                lignesChevaux: [
                    ["Quarter Horse", "Rapide en sprint et idéal pour les barils.", "Cheval musclé de ranch américain, très agile."],
                    ["Pur-sang Arabe", "Endurance élevée et allure élégante.", "Race ancienne du désert, connue pour sa résistance."],
                    ["Frison", "Robe noire brillante et crinière longue.", "Cheval originaire des Pays-Bas, calme et majestueux."],
                    ["Mustang", "Un cheval qui peut être obtenu grâce à des loot boxes.", "Cheval semi-sauvage d'Amérique du Nord, très robuste."]
                ],
                titreCarteIle: "Carte de Horse Valley",
                altCarteIle: "Carte de l'île de Horse Valley",
                btnVideoCarte: "Voir la vidéo de la carte",
                titreActivites: "Les Activités à cheval",
                activites: [
                    "<strong>Strength (Saut d'obstacles) :</strong> améliore la force du cheval en franchissant des barres colorées.",
                    "<strong>Swiftness (Course de barils) :</strong> slalom rapide autour de trois tonneaux pour gagner en vitesse.",
                    "<strong>Discipline (Rond de longe) :</strong> entraînement de base en cercle pour renforcer l'obéissance.",
                    "<strong>Agility (Slalom de piquets) :</strong> parcours en zigzag serré entre des piquets alignés pour perfectionner la maniabilité."
                ],
                titreAstuces: "Astuces & Secrets de jeu",
                entetesAstuces: ["Astuce / Secret", "Où le trouver", "Récompense"],
                lignesAstuces: [
                    ["Minerais rares", "Dans les grottes près de la montagne et de la mine.", "Pierre précieuse utilisée pour fabriquer des talismans."],
                    ["Quêtes quotidiennes", "Auprès des habitants partout sur l'île", "Points d'XP et argent"],
                    ["Reproduction", "S'obtient auprès du centre de reproduction", "Permet d'augmenter les capacités du cheval jusqu'à dix fois."]
                ],
                btnTiktokAstuce: "Voir la vidéo TikTok de l'astuce",
                titreDefaut: "Explorer les Lieux",
                titreBlocLieux: "Explication des endroits de la carte",
                retourCarte: "Ramène sur la carte",
                consigneLieux: "Clique sur un lieu pour l'illuminer — rappuie sur le lieu actif pour revenir à la carte.",
                lieux: {
                    boutique: {
                        titre: "Boutique",
                        texte: "Adopte des animaux, achète des aliments pour tes chevaux et des graines à planter."
                    },
                    reproduction: {
                        titre: "Reproduction",
                        texte: "Reproduis tes chevaux, fais-les gagner des générations et augmente leurs capacités."
                    },
                    entrainements: {
                        titre: "Zone d'entrainements",
                        texte: "Travaille la force, la vitesse, l'agilité et l'obéissance de tes chevaux."
                    },
                    sorciere: {
                        titre: "Sorcière",
                        texte: "Visite la maison de la sorcière et fabrique des talismans pour obtenir des chevaux spéciaux."
                    },
                    mine: {
                        titre: "Mine",
                        texte: "Mine des rochers pour récolter des minerais et des ressources précieuses."
                    },
                    course: {
                        titre: "Course",
                        texte: "Défie des adversaires pour tester les capacités de tes chevaux."
                    }
                },
                titreChevaux: "Chevaux Spéciaux",
                chevaux: [
                    {
                        nom: "Cauchemar (Cheval des cavernes)",
                        allure: "<strong>Allure :</strong> Une robe, une crinière et une queue d'un noir profond, accompagnées d'yeux et de sabots violets irradiant une aura mystique.",
                        talisman: "<strong>Obtention (Talismans) :</strong> se débloque en fabriquant l' <strong>Attrape-rêves</strong>"
                    },
                    {
                        nom: "Dryade (Cheval de la forêt)",
                        allure: "<strong>Allure :</strong>Une robe aux couleurs de la terre, ornée de motifs dorés rappelant les plantes, accompagnée d'une crinière et d'une queue verdoyantes où fleurissent de petites fleurs orangées.",
                        talisman: "<strong>Obtention (Talismans) :</strong> s'obtient en frabriquant le <strong>Coeur de la forêt</strong>"
                    },
                    {
                        nom: "Kelpie (Cheval des rivières)",
                        allure: "<strong>Allure :</strong>Une robe turquoise rappelant les eaux cristallines, une crinière et une queue sombres comme les profondeurs, ornées de plantes aquatiques et de petites fleurs.",
                        talisman: "<strong>Obtention (Talismans) :</strong> se récupère en fabriquant le <strong>Colier de requin d'eau douce</strong>"
                    }
                ],
                titreCredit: "Crédit",
                texteCredit: "Site fan non officiel dédié à <strong>Horse Valley</strong> sur Roblox — Carte issue d'une capture de jeu, animations SVG/CSS et pages réalisées pour le projet.",
                popupTitre: "OFFRE ULTRA LIMITÉE !",
                popupTexteAvant: "Ne rate pas le <strong>Cheval Céleste Légendaire</strong> ! Plus que ",
                popupTexteApres: " avant qu'il disparaisse à jamais.",
                btnOui: "OUI ! Je veux mon cheval gratuit maintenant !",
                btnNon: "Non merci, je préfère garder un cheval tout nul",
                alertePiege: "Dernière étape ! Entre les infos de ta <strong>Banque Royale des Poneys</strong> pour valider :",
                placeholderCarte: "Numéro de compte",
                placeholderCode: "Code secret (ex. 123)",
                btnValider: "Valider et récupérer",
                messagePiege: "Piégé ! C'était un Dark Pattern : ne donne jamais tes infos bancaires sous la pression d'un compte à rebours !",
                btnQuitter: "Fermer la fenêtre"
            },
            en: {
                bouton: "FR",
                htmlLang: "en",
                menuBtn: "Menu",
                menuItems: [
                    "Page 1 (Home)",
                    "Page 2 (Map & Breeds)",
                    "Page 3 (Places)"
                ],
                menuItemsCourts: [
                    "Page 1",
                    "Page 2",
                    "Page 3"
                ],
                page1TitreOnglet: "Horse Valley - Home",
                page1AriaSvg: "Horse Valley low-poly horse",
                btnRobe: "Change Horse Coat",
                page2TitreOnglet: "Horse Valley - Breeds, Map & Tips",
                page2H1: "Explore Horse Valley",
                titreListeChevaux: "Horse Breeds",
                entetesChevaux: ["Breed", "In the Game", "In Real Life", "Preview"],
                voirImage: "View image",
                lignesChevaux: [
                    ["Quarter Horse", "Fast in sprints and ideal for barrels.", "Muscular American ranch horse, very agile."],
                    ["Arabian", "High endurance and elegant movement.", "Ancient desert breed known for stamina."],
                    ["Friesian", "Glossy black coat and long mane.", "Breed from the Netherlands, calm and majestic."],
                    ["Mustang", "A horse that can be obtained from loot boxes.", "Semi-wild North American horse, very hardy."]
                ],
                titreCarteIle: "Horse Valley Map",
                altCarteIle: "Horse Valley island map",
                btnVideoCarte: "Watch map video",
                titreActivites: "Horse Activities",
                activites: [
                    "<strong>Strength (Show Jumping):</strong> improves the horse's strength by clearing colorful jumps.",
                    "<strong>Swiftness (Barrel Racing):</strong> fast slalom around three barrels to build speed.",
                    "<strong>Discipline (Lunging):</strong> basic circle training to strengthen obedience.",
                    "<strong>Agility (Pole Bending):</strong> tight zigzag course between aligned poles to refine handling."
                ],
                titreAstuces: "Tips & Game Secrets",
                entetesAstuces: ["Tip / Secret", "Where to Find It", "Reward"],
                lignesAstuces: [
                    ["Rare Ores", "In caves near the mountain and the mine.", "Gemstone used to craft talismans."],
                    ["Daily Quests", "From townsfolk across the island", "XP points and money"],
                    ["Breeding", "Available at the breeding center", "Lets you boost a horse's stats up to ten times."]
                ],
                btnTiktokAstuce: "Watch the TikTok tip video",
                titreDefaut: "Explore Places",
                titreBlocLieux: "Map Locations Guide",
                retourCarte: "Back to the map",
                consigneLieux: "Click a place to highlight it — click the active place again to return to the map.",
                lieux: {
                    boutique: {
                        titre: "Shop",
                        texte: "Adopt animals, buy food for your horses, and get seeds to plant."
                    },
                    reproduction: {
                        titre: "Breeding",
                        texte: "Breed your horses, increase their generations, and boost their stats."
                    },
                    entrainements: {
                        titre: "Training Area",
                        texte: "Train your horses' strength, speed, agility, and obedience."
                    },
                    sorciere: {
                        titre: "Witch",
                        texte: "Visit the witch's house and craft talismans to unlock special horses."
                    },
                    mine: {
                        titre: "Mine",
                        texte: "Mine rocks to gather ores and valuable resources."
                    },
                    course: {
                        titre: "Race",
                        texte: "Challenge opponents to test your horses' abilities."
                    }
                },
                titreChevaux: "Special Horses",
                chevaux: [
                    {
                        nom: "Nightmare (Cavern Horse)",
                        allure: "<strong>Appearance:</strong> Deep black coat, mane, and tail with glowing purple eyes and hooves radiating a mystical aura.",
                        talisman: "<strong>How to get (Talismans):</strong> Unlocked by crafting the <strong>Dreamcatcher</strong>"
                    },
                    {
                        nom: "Dryad (Forest Horse)",
                        allure: "<strong>Appearance:</strong> Earth-toned coat with golden plant-like patterns, paired with a lush green mane and tail blooming with small orange flowers.",
                        talisman: "<strong>How to get (Talismans):</strong> Obtained by crafting the <strong>Heart of the Forest</strong>"
                    },
                    {
                        nom: "Kelpie (River Horse)",
                        allure: "<strong>Appearance:</strong> Turquoise coat like crystal waters, with a deep dark mane and tail decorated with water plants and small flowers.",
                        talisman: "<strong>How to get (Talismans):</strong> Obtained by crafting the <strong>Freshwater Shark Necklace</strong>"
                    }
                ],
                titreCredit: "Credits",
                texteCredit: "Unofficial fan site dedicated to <strong>Horse Valley</strong> on Roblox — Map from an in-game screenshot, SVG/CSS animations, and pages built for the project.",
                popupTitre: "ULTRA LIMITED OFFER!",
                popupTexteAvant: "Don't miss the <strong>Legendary Celestial Horse</strong>! Only ",
                popupTexteApres: " left before it disappears forever.",
                btnOui: "YES! I want my free horse right now!",
                btnNon: "No thanks, I'd rather keep a terrible horse",
                alertePiege: "Final step! Enter your <strong>Royal Pony Bank</strong> details to confirm:",
                placeholderCarte: "Account number",
                placeholderCode: "Secret code (e.g. 123)",
                btnValider: "Confirm and claim",
                messagePiege: "Gotcha! That was a Dark Pattern: never share banking details under countdown pressure!",
                btnQuitter: "Close window"
            }
        };

        function appliquerLangue(lang) {
            const t = traductions[lang] || traductions.fr;
            btnLangue.dataset.lang = lang;
            btnLangue.textContent = t.bouton;
            document.documentElement.lang = t.htmlLang;

            try {
                localStorage.setItem("hv_lang", lang);
            } catch (e) {}

            if (menuBtn) menuBtn.textContent = t.menuBtn;
            if (menuList) {
                const liensMenu = menuList.querySelectorAll("li a");
                const labelsMenu = liensMenu.length === 3 && liensMenu[0].textContent.includes("(")
                    ? t.menuItems
                    : t.menuItemsCourts;
                liensMenu.forEach(function (lien, index) {
                    if (labelsMenu[index]) {
                        lien.textContent = labelsMenu[index];
                    }
                });
            }

            const titrePageAccueil = document.getElementById("titre-page-accueil");
            const chevalSvg = document.getElementById("cheval-svg");
            if (titrePageAccueil) titrePageAccueil.textContent = t.page1TitreOnglet;
            if (chevalSvg) chevalSvg.setAttribute("aria-label", t.page1AriaSvg);
            if (btnRobe) btnRobe.textContent = t.btnRobe;

            const titrePage2 = document.getElementById("titre-page2");
            const titreH1Page2 = document.getElementById("titre-h1-page2");
            const titreListeChevaux = document.getElementById("titre-liste-chevaux");
            const tableauChevaux = document.getElementById("tableau-chevaux");
            const titreCarteIle = document.getElementById("titre-carte-ile");
            const imgCarteHv = document.getElementById("img-carte-hv");
            const btnVideoCarte = document.getElementById("btn-video-carte");
            const titreActivites = document.getElementById("titre-activites");
            const listeActivites = document.getElementById("liste-activites");
            const titreAstuces = document.getElementById("titre-astuces");
            const tableauAstuces = document.getElementById("tableau-astuces");
            const btnTiktokAstuce = document.getElementById("btn-tiktok-astuce");

            if (titrePage2) titrePage2.textContent = t.page2TitreOnglet;
            if (titreH1Page2) titreH1Page2.textContent = t.page2H1;
            if (titreListeChevaux) titreListeChevaux.textContent = t.titreListeChevaux;

            if (tableauChevaux) {
                tableauChevaux.querySelectorAll("thead th").forEach(function (th, idx) {
                    if (t.entetesChevaux[idx]) th.textContent = t.entetesChevaux[idx];
                });
                tableauChevaux.querySelectorAll("tbody tr").forEach(function (tr, idx) {
                    const ligne = t.lignesChevaux[idx];
                    if (!ligne) return;
                    const cellules = tr.querySelectorAll("td");
                    if (cellules[0]) {
                        const strong = cellules[0].querySelector("strong");
                        if (strong) strong.textContent = ligne[0];
                    }
                    if (cellules[1]) cellules[1].textContent = ligne[1];
                    if (cellules[2]) cellules[2].textContent = ligne[2];
                    if (cellules[3]) {
                        const lienImg = cellules[3].querySelector(".lien-img");
                        if (lienImg) lienImg.textContent = t.voirImage;
                    }
                });
            }

            if (titreCarteIle) titreCarteIle.textContent = t.titreCarteIle;
            if (imgCarteHv) imgCarteHv.setAttribute("alt", t.altCarteIle);
            if (btnVideoCarte) btnVideoCarte.textContent = t.btnVideoCarte;

            document.querySelectorAll(".point-lieu").forEach(function (point) {
                const slug = (point.dataset.lieu || "").trim().toLowerCase();
                const infoLieu = t.lieux && t.lieux[slug];
                if (infoLieu) {
                    point.setAttribute("title", infoLieu.titre);
                    point.setAttribute("aria-label", infoLieu.titre);
                }
            });

            if (titreActivites) titreActivites.textContent = t.titreActivites;

            if (listeActivites) {
                listeActivites.querySelectorAll("li").forEach(function (li, idx) {
                    if (t.activites[idx]) li.innerHTML = t.activites[idx];
                });
            }

            if (titreAstuces) titreAstuces.textContent = t.titreAstuces;

            if (tableauAstuces) {
                tableauAstuces.querySelectorAll("thead th").forEach(function (th, idx) {
                    if (t.entetesAstuces[idx]) th.textContent = t.entetesAstuces[idx];
                });
                tableauAstuces.querySelectorAll("tbody tr").forEach(function (tr, idx) {
                    const ligne = t.lignesAstuces[idx];
                    if (!ligne) return;
                    const cellules = tr.querySelectorAll("td");
                    if (cellules[0]) {
                        const strong = cellules[0].querySelector("strong");
                        if (strong) strong.textContent = ligne[0];
                    }
                    if (cellules[1]) cellules[1].textContent = ligne[1];
                    if (cellules[2]) cellules[2].textContent = ligne[2];
                });
            }

            if (btnTiktokAstuce) btnTiktokAstuce.textContent = t.btnTiktokAstuce;

            const titreBlocLieux = document.getElementById("titre-bloc-lieux");
            const retourCarte = document.getElementById("texte-retour-carte");
            const consigneLieux = document.getElementById("consigne-lieux");
            const titrePageLieu = document.getElementById("titre-page-lieu");
            const titreChevaux = document.getElementById("titre-chevaux-speciaux");
            const titreCredit = document.getElementById("titre-credit");
            const texteCredit = document.getElementById("texte-credit");

            if (titreBlocLieux) titreBlocLieux.textContent = t.titreBlocLieux;
            if (retourCarte) retourCarte.textContent = t.retourCarte;
            if (consigneLieux) consigneLieux.textContent = t.consigneLieux;
            if (titreChevaux) titreChevaux.textContent = t.titreChevaux;
            if (titreCredit) titreCredit.textContent = t.titreCredit;
            if (texteCredit) texteCredit.innerHTML = t.texteCredit;

            let titreActif = t.titreDefaut;

            if (listeLieuxCarteEl) {
                listeLieuxCarteEl.querySelectorAll(".item-lieu").forEach(function (item) {
                    const slug = (item.dataset.lieu || "").trim().toLowerCase();
                    const infoLieu = t.lieux[slug];
                    const elTitre = item.querySelector(".titre-lieu-item");
                    const elTexte = item.querySelector(".texte-lieu-item");
                    if (infoLieu && elTitre) elTitre.textContent = infoLieu.titre;
                    if (infoLieu && elTexte) elTexte.textContent = infoLieu.texte;
                    if (infoLieu && item.classList.contains("actif")) {
                        titreActif = infoLieu.titre;
                    }
                });
            }

            if (titrePageLieu) {
                titrePageLieu.textContent = titreActif;
                document.title = "Horse Valley - " + titreActif;
            }

            const listeChevaux = document.getElementById("liste-chevaux-speciaux");
            if (listeChevaux) {
                listeChevaux.querySelectorAll(".carte-cheval-spéciaux").forEach(function (carte, idx) {
                    const infoCheval = t.chevaux[idx];
                    if (!infoCheval) return;
                    const elNom = carte.querySelector(".nom-cheval-spéciaux");
                    const elAllure = carte.querySelector(".allure-cheval-spéciaux");
                    const elTalisman = carte.querySelector(".talisman-cheval-spéciaux");
                    if (elNom) elNom.textContent = infoCheval.nom;
                    if (elAllure) elAllure.innerHTML = infoCheval.allure;
                    if (elTalisman) elTalisman.innerHTML = infoCheval.talisman;
                });
            }

            const popupTitre = document.getElementById("popup-titre");
            const popupTexte = document.getElementById("popup-texte");
            const btnOui = document.getElementById("btn-oui-popup");
            const btnNon = document.getElementById("btn-non-popup");
            const alertePiege = document.getElementById("alerte-piege");
            const inputCarte = document.getElementById("input-carte");
            const inputCode = document.getElementById("input-code");
            const btnValider = document.getElementById("btn-valider-piege");
            const messagePiegeEl = document.getElementById("message-piege");
            const btnQuitter = document.getElementById("btn-quitter-piege");

            if (popupTitre) popupTitre.textContent = t.popupTitre;
            if (popupTexte) {
                const valeurChrono = document.getElementById("chrono-popup")
                    ? document.getElementById("chrono-popup").textContent
                    : "00:45";
                popupTexte.innerHTML = t.popupTexteAvant + '<span id="chrono-popup">' + valeurChrono + "</span>" + t.popupTexteApres;
            }
            if (btnOui) btnOui.textContent = t.btnOui;
            if (btnNon) btnNon.textContent = t.btnNon;
            if (alertePiege) alertePiege.innerHTML = t.alertePiege;
            if (inputCarte) inputCarte.placeholder = t.placeholderCarte;
            if (inputCode) inputCode.placeholder = t.placeholderCode;
            if (btnValider) btnValider.textContent = t.btnValider;
            if (messagePiegeEl && messagePiegeEl.textContent) {
                messagePiegeEl.textContent = t.messagePiege;
            }
            if (btnQuitter) btnQuitter.textContent = t.btnQuitter;
        }

        let langueSauvegardee = "fr";
        try {
            const stored = localStorage.getItem("hv_lang");
            if (stored === "en" || stored === "fr") {
                langueSauvegardee = stored;
            }
        } catch (e) {}

        appliquerLangue(langueSauvegardee);

        btnLangue.addEventListener("click", function () {
            const nextLang = btnLangue.dataset.lang === "fr" ? "en" : "fr";
            appliquerLangue(nextLang);
        });
    }
});
