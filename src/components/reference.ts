interface ReferencesProps {
    name: string;
    description: string;
    translationKey: string;
}

function myRef(Reference:ReferencesProps){
    return`
        <div class="ref-card">
            <h4>,,</h4>
            <h5>${Reference.name}</h5>
            <h7 data-i18n="reference-role">Teamkollege</h7>
            <span class="ref-description" data-i18n="${Reference.translationKey}">${Reference.description}</span>
        </div>
    `
}

export default myRef;