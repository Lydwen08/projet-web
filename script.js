// Le script de tout le site, chargé par chaque page avec defer.
// Sélection des éléments du HTML nécessaires pour l'interaction
const menuBtn = document.getElementById("menu-btn");
const menuList = document.getElementById("menu-list");
const btnRobe = document.getElementById("btn-robe");
const chevalAnime = document.getElementById("cheval-anime");
const cadreAnimation = document.querySelector(".cadre-animation");

// Liste des différentes robes disponibles pour le cheval
const robes = [
    {
        src: "images/cheval-brun.gif",
        alt: "Cheval animé à la robe brune",
        couleurFond: "#ffffff"
    },
    {
        src: "images/cheval-blanc.gif",
        alt: "Cheval animé à la robe blanche",
        couleurFond: "#e3f2fd"
    },
    {
        src: "images/cheval-noir.gif",
        alt: "Cheval animé à la robe noire",
        couleurFond: "#fff3e0"
    },
    {
        src: "images/cheval-arc-en-ciel.gif",
        alt: "Cheval animé à la robe arc-en-ciel",
        couleurFond: "#fce4ec"
    }
];

// Index qui mémorise la robe actuellement affichée (0 = première robe)
let indexRobeActuelle = 0;

// Événement au clic sur le bouton "Menu" : affiche ou cache la liste
menuBtn.addEventListener("click", function () {
    menuList.classList.toggle("cache");
});

// Événement au clic sur le bouton "Changer la robe du cheval"
btnRobe.addEventListener("click", function () {
    // Passe à la robe suivante et revient à 0 après la dernière
    indexRobeActuelle = (indexRobeActuelle + 1) % robes.length;

    // Récupère les infos de la nouvelle robe
    const robeChoisie = robes[indexRobeActuelle];

    // Met à jour l'image, le texte alternatif et la couleur du cadre
    chevalAnime.src = robeChoisie.src;
    chevalAnime.alt = robeChoisie.alt;
    cadreAnimation.style.backgroundColor = robeChoisie.couleurFond;
});
