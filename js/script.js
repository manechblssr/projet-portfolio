// Changement de langue FR / EN
const boutonLangue = document.querySelector("#bouton-langue");
let langue = "fr";

function changerTexte(selecteur, texte) {
    const element = document.querySelector(selecteur);
    if (element !== null) {
        element.textContent = texte;
    }
}

function changerLangue() {
    if (langue === "fr") {
        langue = "en";
        boutonLangue.textContent = "FR";

        // Navigation et pied de page
        changerTexte("#nav-accueil", "Home");
        changerTexte("#nav-projets", "Projects");
        changerTexte("#nav-contact", "Contact");
        changerTexte("#pied-page", "© 2026 Manech Blossier. All rights reserved.");

        // Page accueil
        changerTexte("#titre-accueil", "Me, Manech");
        changerTexte("#texte-bio", "I am a first-year AI Bachelor student at ECE. I am passionate about artificial intelligence and the web. I am curious and motivated. Alongside my studies, I build small projects, draw and paint.");
        changerTexte("#titre-parcours", "My academic background");
        changerTexte("#diplome-1", "TECHNOLOGICAL BACCALAUREATE : STI2D");
        changerTexte("#note-1", "Graduated with honors");
        changerTexte("#diplome-2", "BACHELOR : ARTIFICIAL INTELLIGENCE");
        changerTexte("#note-2", "In progress");
        changerTexte("#diplome-3", "ENGINEERING DEGREE : CYBERSECURITY");
        changerTexte("#note-3", "Upcoming");

        // Page projets
        changerTexte("#titre-projets", "My projects");
        changerTexte("#p1-resume", "Project designed and built with three classmates during my two years in STI2D for the Engineering Sciences Olympiad.");
        changerTexte("#p1-technos", "Technologies : Arduino, ultrasonic sensors, AI camera, HTML, CSS");
        changerTexte("#p1-desc", "This project replaces fixed road medians with motorized solar-powered modules. The system detects traffic density in real time and moves the blocks to open an extra lane or reserve a bus lane. 2nd place in the Versailles academy two years in a row and national finalist at OSI 2025, supported by Transdev Group.");
        changerTexte("#p1-lien", "View project website");
        changerTexte("#p2-titre", "Where is my book?");
        changerTexte("#p2-resume", "App to find a book in a local bookstore near you.");
        changerTexte("#p2-technos", "Technologies : HTML, CSS, JavaScript, maps");
        changerTexte("#p2-desc", "\"Where is my book?\" will be a free app helping readers find the book they want in nearby bookstores. Search and a map show stores that have it in stock or can order it, with distance, price and opening hours, plus in-store reservation.");
        changerTexte("#p2-lien", "View project website");
        changerTexte("#p3-resume", "Website for the class to organize courses, share resources and track homework.");
        changerTexte("#p3-technos", "Technologies : HTML, CSS, GitHub Pages, Telegram channel");
        changerTexte("#p3-desc", "Biblio B1 was created with Maxence to gather all course PDFs, exams and homework for our class. Students contribute to help each other stay organized, with alerts sent through a Telegram channel.");
        changerTexte("#p3-lien", "View project website");
        changerTexte("#bouton-contact", "Contact me");

        // Page contact
        changerTexte("#titre-contact", "Contact me");
        changerTexte("#intro-contact", "Send me an email, or fill out the form.");
        changerTexte("#label-nom", "Name");
        changerTexte("#label-arrondissement", "District");
        changerTexte("#bouton-envoyer", "Send");
        changerTexte("#note-obligatoire", "Name, email and message are required.");
    } else {
        langue = "fr";
        boutonLangue.textContent = "EN";

        // Navigation et pied de page
        changerTexte("#nav-accueil", "Accueil");
        changerTexte("#nav-projets", "Projets");
        changerTexte("#nav-contact", "Contact");
        changerTexte("#pied-page", "© 2026 Manech Blossier. Tous droits réservés.");

        // Page accueil
        changerTexte("#titre-accueil", "Moi, Manech");
        changerTexte("#texte-bio", "je suis en première année de bachelor IA a l'ECE, je suis passionnement passioné de ma passion pour l'intelligence artificielle et le monde de l'internet. je suis quelqu'un de curieux et de motivé. En parallèle de mes études, je fais de petits projets, je pratique le dessins et je peins également");
        changerTexte("#titre-parcours", "Mon parcours académique");
        changerTexte("#diplome-1", "BAC TECHNOLOGIQUE : STI2D");
        changerTexte("#note-1", "Obtention avec mention");
        changerTexte("#diplome-2", "BACHELOR : INTELLIGENCE ARTIFICIELLE");
        changerTexte("#note-2", "En cours");
        changerTexte("#diplome-3", "DIPLÔME D'INGÉNIEUR : SPÉCIALISATION CYBERSÉCURITÉ");
        changerTexte("#note-3", "À l'avenir");

        // Page projets
        changerTexte("#titre-projets", "Mes projets");
        changerTexte("#p1-resume", "Projet pensé et développé avec trois camarades pendant mes deux années en STI2D pour les Olympiades de Sciences de l'Ingénieur.");
        changerTexte("#p1-technos", "Technologies : Arduino, capteurs ultrasons, caméra IA, HTML, CSS");
        changerTexte("#p1-desc", "Le projet remplace les terre-pleins centraux fixes par des blocs motorisés modulables et autonomes à l'énergie solaire. Le système détecte la densité du trafic en temps réel et déplace les modules pour ouvrir une voie supplémentaire ou réserver un couloir aux transports en commun. 2e de l'académie de Versailles deux années de suite et finaliste national des OSI 2025, avec le soutien de Transdev Group.");
        changerTexte("#p1-lien", "Voir le site du projet");
        changerTexte("#p2-titre", "Où est mon livre ?");
        changerTexte("#p2-resume", "Application permettant de trouver un livre dans une librairie proche de chez soi.");
        changerTexte("#p2-technos", "Technologies : HTML, CSS, JavaScript, cartographie");
        changerTexte("#p2-desc", "« Où est mon livre ? » sera une application gratuite qui aide les lecteurs à trouver le livre qu'ils cherchent en magasin. Une recherche et une carte affichent les librairies qui l'ont en rayon ou peuvent le commander, avec la distance, le prix et les horaires, puis permettent de le réserver. L'objectif est de soutenir les librairies locales.");
        changerTexte("#p2-lien", "Voir le site du projet");
        changerTexte("#p3-resume", "Site pour la classe afin d'organiser les cours, partager les ressources et suivre les devoirs.");
        changerTexte("#p3-technos", "Technologies : HTML, CSS, GitHub Pages, canal Telegram");
        changerTexte("#p3-desc", "Biblio B1 a été pensé avec Maxence pour centraliser tous les PDF de cours, les contrôles et les devoirs de la classe. Le site est alimenté par les étudiants pour s'entraider et mieux s'organiser, avec des alertes envoyées sur un canal Telegram.");
        changerTexte("#p3-lien", "Voir le site du projet");
        changerTexte("#bouton-contact", "Me contacter");

        // Page contact
        changerTexte("#titre-contact", "Me contacter");
        changerTexte("#intro-contact", "Écrivez-moi par mail, ou remplissez le formulaire.");
        changerTexte("#label-nom", "Nom");
        changerTexte("#label-arrondissement", "Arrondissement");
        changerTexte("#bouton-envoyer", "Envoyer");
        changerTexte("#note-obligatoire", "Nom, email et message sont obligatoires.");
    }
}

if (boutonLangue !== null) {
    boutonLangue.addEventListener("click", changerLangue);
}

// Afficher la liste "Precisez" quand on coche "Autre" sur la page contact
const choixStatut = document.querySelectorAll('input[name="status"]');
const blocPrecision = document.querySelector(".precision");

if (blocPrecision !== null) {
    for (const radio of choixStatut) {
        radio.addEventListener("change", function () {
            if (radio.value === "Autre") {
                blocPrecision.classList.remove("cache");
            } else {
                blocPrecision.classList.add("cache");
            }
        });
    }
}
