import { setupLogo } from "./logo";
import { Link } from './link.component';
import { ImageComponent } from "./image.component";

const locationIconPath_1 = "/img/Mail-icon.svg";
const locationIconPath_2 = "/img/Githup-icon.svg";
const locationIconPath_3 = "/img/LinkedIn-icon.svg";
export function setupFooter() {
    return `
    <footer id="main-footer">
    <div class="footer-content-wrapper limitet">

    <div class="footer-content-left">
    ${setupLogo()}  
        <span>&copy; 2026 Maik Pankow. <span data-i18n="footer-rights"></span></span>
    </div>
    <div class="footer-content-right">
    <div class="footer-icon-content">
    
     ${Link('#contact', '','',undefined,ImageComponent("location-icon", locationIconPath_1, "Location Icon"))}
                ${Link('https://github.com/Maik649','', '_blank',undefined, ImageComponent("location-icon", locationIconPath_2, "Location Icon"))}
                ${Link('https://www.linkedin.com/in/maik-pankow-6aaba0376','', '_blank', undefined, ImageComponent("location-icon", locationIconPath_3, "Location Icon"))}
    </div>
        <nav class="footer-legal-links" aria-label="Rechtliche Informationen">
            <a href="/privacy-policy.html">Datenschutz</a>
            <a href="/legal-notice.html">Impressum</a>
        </nav>

    </div>
    </div>
    </footer>
    `;
}