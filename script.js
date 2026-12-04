
const songs = [

    {
        title: "Bored",
        album: "Adrenaline",
        description: "One of the band's first singles."
    },

    {
        title: "7 Words",
        album: "Adrenaline",
        description: "A fast and aggressive early classic."
    },

    {
        title: "My Own Summer",
        album: "Around The Fur",
        description: "One of the most iconic songs of the band."
    },

    {
        title: "Be Quiet And Drive",
        album: "Around The Fur",
        description: "A classic alternative metal anthem."
    },

    {
        title: "Change",
        album: "White Pony",
        description: "The biggest commercial success of Deftones."
    },

    {
        title: "Digital Bath",
        album: "White Pony",
        description: "Dreamy atmosphere and melodic vocals."
    },

    {
        title: "Passenger",
        album: "White Pony",
        description: "Featuring Maynard James Keenan."
    },

    {
        title: "Minerva",
        album: "Deftones",
        description: "One of the band's most emotional songs."
    },

    {
        title: "Hole In The Earth",
        album: "Saturday Night Wrist",
        description: "Lead single from Saturday Night Wrist."
    },

    {
        title: "Diamond Eyes",
        album: "Diamond Eyes",
        description: "Powerful comeback after difficult years."
    },

    {
        title: "Sextape",
        album: "Diamond Eyes",
        description: "A fan favourite."
    },

    {
        title: "Tempest",
        album: "Koi No Yokan",
        description: "Progressive and atmospheric."
    },

    {
        title: "Swerve City",
        album: "Koi No Yokan",
        description: "Fast and energetic opening track."
    },

    {
        title: "Prayers/Triangles",
        album: "Gore",
        description: "Lead single from Gore."
    },

    {
        title: "Phantom Bride",
        album: "Gore",
        description: "Features guitar work from Jerry Cantrell."
    },

    {
        title: "Ohms",
        album: "Ohms",
        description: "The title track of the album Ohms."
    },

    {
        title: "Genesis",
        album: "Ohms",
        description: "A heavy and atmospheric track from Ohms."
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


function ouvrirModal(i) {
    document.getElementById("modalTitle").innerHTML = songs[i].title;
    document.getElementById("modalAlbum").innerHTML = "Album : " + songs[i].album;
    document.getElementById("modalDescription").innerHTML = songs[i].description;
    document.getElementById("songModal").style.display = "block";
}

function fermerModal() {
    document.getElementById("songModal").style.display = "none";
}

const dateConcert = new Date("May 5, 2027 20:00:00");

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

function ajouterZero(nombre) {
    return nombre < 10 ? "0" + nombre : "" + nombre;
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

function ajouterMessage() {
    const nom = document.getElementById("name").value;
    const texte = document.getElementById("message").value;

    if (nom.length < 2) {
        alert("Le nom doit contenir au moins 2 caractères.");
        return false;
    }

    if (texte.length < 5) {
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