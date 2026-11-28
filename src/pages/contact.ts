
export function Contact(){
    return `
    <section id="contact" class="contact-section">
    <div class="shape-content"></div>
    <div class="contact-wrapper">    
    <div class="limitet --balck">
     <h2 data-i18n="contact-headline" class="headline-extra">Sag Hallo</h2>
     <h3 data-i18n="contact-subheading">Möchtest du ein neues Projekt besprechen?</h3>
     <span data-i18n="contact-intro">Sag Hallo! Lass uns deine Ideen besprechen und verwirklichen</span>
    <form class="contact-form" novalidate>
    <div class="input-wrapper">
    <input id="vollname" type="text" name="vollname" minlength="7" aria-describedby="name-status" placeholder=" ">
    <label for="vollname" data-i18n="contact-name">Ihr Name</label>
    <span class="validation-status" id="name-status" aria-live="polite">
      <img alt="">
      <span class="validation-message"></span>
    </span>
    </div>
    <div class="input-wrapper">
    <input id="email" type="email" name="email"  aria-describedby="email-status" placeholder=" ">
    <label for="email" data-i18n="contact-email">Ihre E-Mail</label>
    <span class="validation-status" id="email-status" aria-live="polite">
    <img alt="">
      <span class="validation-message"></span>
    </span>
    </div>
    <div class="input-wrapper">
    <textarea id="nachricht" name="nachricht" cols="3" rows="4" minlength="10" required placeholder=" "></textarea>
    <label for="nachricht" data-i18n="contact-message">Ihre Nachricht</label>
    <span class="validation-status" id="message-status" aria-live="polite">
    <img alt="">
    <span class="validation-message"></span>
    </span>
        </div>
    <div class="privacy-consent">
      <input id="privacy-consent" type="checkbox" name="privacyAccepted" required aria-describedby="privacy-status">

          <label for="privacy-consent"><span data-i18n="contact-privacy-start">Ich habe die</span> <a href="/datenschutz.html" target="_blank" rel="noopener noreferrer" data-i18n="contact-privacy-link">Datenschutzerklärung</a> <span data-i18n="contact-privacy-end">gelesen und stimme der Verarbeitung meiner Daten wie beschrieben zu.</span></label>
          <span class="validation-status" id="privacy-status" aria-live="polite">
          <img alt="">
        <span class="validation-message"></span>
      </span>
    </div>
    <div class="contact-form-footer">
    <p class="form-feedback" id="form-feedback" aria-live="polite"></p>
    </div>
    </form>
    </div>
    </div>
    </section>`   
}