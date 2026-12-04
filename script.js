
const songs = [

   {
    title: "Bored",
    album: "Adrenaline",
    annee: "1995",
    duree: "4 min 06 s",
    genre: "Nu Metal",
    popularite: "★★★★☆",
    description: "Premier grand succès du groupe. La chanson exprime la lassitude et le besoin de rompre avec la monotonie quotidienne."
},
{
    title: "7 Words",
    album: "Adrenaline",
    annee: "1995",
    duree: "3 min 44 s",
    genre: "Nu Metal",
    popularite: "★★★★☆",
    description: "Titre énergique et provocateur abordant les tensions sociales et la révolte contre certaines formes d'injustice."
},
{
    title: "My Own Summer",
    album: "Around The Fur",
    annee: "1997",
    duree: "3 min 35 s",
    genre: "Metal alternatif",
    popularite: "★★★★★",
    description: "L'une des chansons emblématiques du groupe. Elle évoque le désir de s'éloigner du monde extérieur et de ses contraintes."
},
{
    title: "Be Quiet And Drive",
    album: "Around The Fur",
    annee: "1997",
    duree: "5 min 08 s",
    genre: "Rock alternatif",
    popularite: "★★★★★",
    description: "Une chanson qui symbolise l'évasion, le départ et la recherche d'un nouvel horizon."
},
{
    title: "Change (In The House Of Flies)",
    album: "White Pony",
    annee: "2000",
    duree: "4 min 59 s",
    genre: "Metal alternatif",
    popularite: "★★★★★",
    description: "Plus grand succès commercial du groupe. Le thème principal est la transformation et le changement personnel."
},
{
    title: "Digital Bath",
    album: "White Pony",
    annee: "2000",
    duree: "4 min 15 s",
    genre: "Rock alternatif",
    popularite: "★★★★★",
    description: "Chanson atmosphérique connue pour sa douceur mélodique et son ambiance mystérieuse."
},
{
    title: "Passenger",
    album: "White Pony",
    annee: "2000",
    duree: "6 min 08 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Titre puissant qui explore les sensations fortes, la liberté et l'intensité des émotions."
},
{
    title: "Minerva",
    album: "Deftones",
    annee: "2003",
    duree: "4 min 17 s",
    genre: "Metal alternatif",
    popularite: "★★★★★",
    description: "Une chanson mélodique caractérisée par des guitares imposantes et une forte dimension émotionnelle."
},
{
    title: "Hole In The Earth",
    album: "Saturday Night Wrist",
    annee: "2006",
    duree: "4 min 09 s",
    genre: "Rock alternatif",
    popularite: "★★★★☆",
    description: "Le titre traite de la distance émotionnelle et des difficultés relationnelles."
},
{
    title: "Diamond Eyes",
    album: "Diamond Eyes",
    annee: "2010",
    duree: "3 min 08 s",
    genre: "Metal alternatif",
    popularite: "★★★★★",
    description: "Symbole du renouveau du groupe après une période difficile. Une chanson énergique et optimiste."
},
{
    title: "Sextape",
    album: "Diamond Eyes",
    annee: "2010",
    duree: "4 min 01 s",
    genre: "Rock alternatif",
    popularite: "★★★★★",
    description: "Une chanson mélodique et atmosphérique appréciée pour son ambiance calme et émotionnelle."
},
{
    title: "Tempest",
    album: "Koi No Yokan",
    annee: "2012",
    duree: "6 min 05 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Titre progressif mêlant puissance et mélodie dans une atmosphère mystérieuse."
},
{
    title: "Swerve City",
    album: "Koi No Yokan",
    annee: "2012",
    duree: "2 min 45 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Morceau rapide et dynamique qui ouvre l'album avec beaucoup d'énergie."
},
{
    title: "Prayers/Triangles",
    album: "Gore",
    annee: "2016",
    duree: "3 min 37 s",
    genre: "Rock alternatif",
    popularite: "★★★★☆",
    description: "Le titre combine des sonorités aériennes et puissantes caractéristiques de l'album Gore."
},
{
    title: "Phantom Bride",
    album: "Gore",
    annee: "2016",
    duree: "7 min 33 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Une chanson contemplative qui développe une ambiance sombre et mélancolique."
},
{
    title: "Ohms",
    album: "Ohms",
    annee: "2020",
    duree: "4 min 10 s",
    genre: "Metal alternatif",
    popularite: "★★★★★",
    description: "Titre principal de l'album. Il évoque la résilience et la capacité à avancer malgré les difficultés."
},
{
    title: "Genesis",
    album: "Ohms",
    annee: "2020",
    duree: "5 min 17 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Une chanson puissante qui mêle agressivité musicale et passages atmosphériques."
},
{
    title: "My Mind Is A Mountain",
    album: "Private Music",
    annee: "2025",
    duree: "4 min 32 s",
    genre: "Metal alternatif",
    popularite: "★★★★☆",
    description: "Le morceau explore les réflexions personnelles et les défis mentaux à travers une instrumentation moderne."
},
{
    title: "Milk Of The Madonna",
    album: "Private Music",
    annee: "2025",
    duree: "4 min 48 s",
    genre: "Rock alternatif",
    popularite: "★★★★☆",
    description: "Une chanson aux sonorités variées qui illustre l'évolution musicale récente du groupe."
}

];



function changerTheme() {
    const bouton = document.getElementById("themeBtn");

    if (document.body.className === "light") {
        document.body.className = "";
        bouton.innerHTML = "Mode Clair";
    } else {
        document.body.className = "light";
        bouton.innerHTML = "Mode Sombre";
    }
}


function afficherChansons() {
    const texte = document.getElementById("searchInput").value.toLowerCase();
    const album = document.getElementById("albumFilter").value;
    let html = "";

    for (let i = 0; i < songs.length; i++) {

        const titreOk = songs[i].title.toLowerCase().indexOf(texte) !== -1;

        const albumOk = (album === "all") || (songs[i].album === album);

        if (titreOk && albumOk) {
            html += '<div class="song-card">';
            html += '<h3>' + songs[i].title + '</h3>';
            html += '<p>' + songs[i].album + '</p>';
            html += '<button onclick="ouvrirModal(' + i + ')">Détails</button>';
            html += '</div>';
        }
    }

    if (html === "") {
        html = "<p>Aucune chanson trouvée.</p>";
    }

    document.getElementById("songsContainer").innerHTML = html;
}


function ouvrirModal(i)
{
    document.getElementById("modalTitle").innerHTML =
    songs[i].title;

    document.getElementById("modalAlbum").innerHTML =
    "Album : " + songs[i].album;

    document.getElementById("modalAnnee").innerHTML =
    "Année : " + songs[i].annee;

    document.getElementById("modalDuree").innerHTML =
    "Durée : " + songs[i].duree;

    document.getElementById("modalGenre").innerHTML =
    "Genre : " + songs[i].genre;

    document.getElementById("modalPopularite").innerHTML =
    "Popularité : " + songs[i].popularite;

    document.getElementById("modalDescription").innerHTML =
    "Description : " + songs[i].description;

    document.getElementById("songModal").style.display =
    "block";
}
function fermerModal() {
    document.getElementById("songModal").style.display = "none";
}

const dateConcert = new Date("May 5, 2027 20:00:00");

function ajouterZero(nombre) {
    return nombre < 10 ? "0" + nombre : "" + nombre;
}

function mettreAJourCompteARebours() {
    const maintenant = new Date();
    const difference = dateConcert - maintenant;   // en millisecondes

    if (difference <= 0) {
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
        document.getElementById("ticketsInfo").innerHTML = "Concert terminé";
        return;
    }

    const secondesTotales = Math.floor(difference / 1000);
    const jours = Math.floor(secondesTotales / 86400);
    const heures = Math.floor((secondesTotales % 86400) / 3600);
    const minutes = Math.floor((secondesTotales % 3600) / 60);
    const secondes = secondesTotales % 60;

    document.getElementById("days").innerHTML = ajouterZero(jours);
    document.getElementById("hours").innerHTML = ajouterZero(heures);
    document.getElementById("minutes").innerHTML = ajouterZero(minutes);
    document.getElementById("seconds").innerHTML = ajouterZero(secondes);
}

const messages = [];

function securiser(texte) {
    texte = texte.split("&").join("&amp;");
    texte = texte.split("<").join("&lt;");
    texte = texte.split(">").join("&gt;");
    return texte;
}

function afficherMessages() {
    let html = "";

    for (let i = messages.length - 1; i >= 0; i--) {
        html += '<div class="message-card">';
        html += '<h3>' + securiser(messages[i].nom) + '</h3>';
        html += '<p>' + securiser(messages[i].texte) + '</p>';
        html += '</div>';
    }

    if (html === "") {
        html = "<p>Aucun message pour le moment. Sois le premier !</p>";
    }

    document.getElementById("messagesContainer").innerHTML = html;
}

function sansEspaces(texte) {
    return texte.split(" ").join("");
}

function ajouterMessage() {
    const nom = document.getElementById("name").value;
    const texte = document.getElementById("message").value;

    if (sansEspaces(nom).length < 2) {
        alert("Le nom doit contenir au moins 2 caractères.");
        return false;
    }

    if (sansEspaces(texte).length < 5) {
        alert("Le message doit contenir au moins 5 caractères.");
        return false;
    }

    messages[messages.length] = { nom: nom, texte: texte };

    afficherMessages();

    document.getElementById("name").value = "";
    document.getElementById("message").value = "";

    return false;   
}


document.getElementById("themeBtn").addEventListener("click", changerTheme);
document.getElementById("closeModal").addEventListener("click", fermerModal);
document.getElementById("searchInput").addEventListener("keyup", afficherChansons);
document.getElementById("albumFilter").addEventListener("change", afficherChansons);

afficherChansons();
afficherMessages();
mettreAJourCompteARebours();
setInterval(mettreAJourCompteARebours, 1000);
