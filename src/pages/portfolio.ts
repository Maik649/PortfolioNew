import Project from '../components/project';
export const myProjects = [
        {id: "1", link_1:"https://github.com/Maik649/join", link_2:"https://join.maikpankow.de/", src: "/img/join photos .svg", sub_headline: "HTML, Scss, JavaScript", name: "Join", description: "Join ist ein Kanban-Tool zur strukturierten Aufgabenplanung im Team. Erstelle Tickets, weise Verantwortlichkeiten zu und behalte Deadlines im Blick.", descriptionKey: "project-join-description"},
        {id: "2", link_1:"https://github.com/Maik649/El-Polo-Loco", link_2:"https://elpolooco.maikpankow.de/", src: "img/El-polo-loco.png", sub_headline: "HTML, Scss, TypeSript", name: "El Pollo Loco", description: "El Pollo Loco ist ein kleines Jump-and-Run-Spiel. Sammle Münzen und Flaschen und besiege das Endboss-Chicken.", descriptionKey: "project-pollo-description"},
        {id: "3", link_1:"https://github.com/Maik649/Trocken-Anker", link_2:"https://trockenanker.maikpankow.de/", src: "/img/trockenanker.png", sub_headline: "HTML, Css, Javascript", name: "Trocken Anker", description: "Trocken Anker ist eine Website für Suchthilfe. Sie bietet Informationen, Ressourcen und Unterstützung für Menschen, die mit Suchtproblemen kämpfen.", descriptionKey: "project-trockenanker-description"},
        {id: "4", link_1:"https://github.com/Maik649/Cost-Tracker", link_2:"https://hosting239424.af917.netcup.net/", src: "/img/dasbord.png", sub_headline: "Angular, Scss, TypeScript ", name: "Cost-Tracker", description: "Cost Tracker ist eine Erfassung seiner Täglichen Kosten und Ausgaben. ", descriptionKey: "project-cost-tracker-description"},
    ];
export function Portfolio(){
    return `<section id="portfolio" class="portfolio-section">
                <div class="limitet portfolio-content">
                    <h2 data-i18n="portfolio-headline">Portfolio</h2>
                    <p data-i18n="portfolio-intro">Entdecken Sie hier eine Auswahl meiner Arbeiten – interagieren Sie mit den Projekten, um meine Fähigkeiten in Aktion zu sehen.</p>
                        <div class="project-list">
                            ${myProjects.map((myProject) => Project(myProject)).join('')} 
                        </div>
                </div>  
            </section>`;
  }