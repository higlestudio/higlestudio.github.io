export type Lang = 'it' | 'en';

export const percorsi = {
  it: { home: '/it/', archivio: '/it/work/', contatti: '/it/about/', privacy: '/privacy/', newsletter: '/it/newsletter/', minibrain: '/it/minibrain/', opera: (s: string) => `/it/work/${s}/` },
  en: { home: '/', archivio: '/work/', contatti: '/about/', privacy: '/privacy/', newsletter: '/newsletter/', minibrain: '/minibrain/', opera: (s: string) => `/work/${s}/` },
};

export const testi = {
  it: {
    home: 'Home', archivio: 'Work', contatti: 'About', menu: 'Menu',
    altraLinguaNome: 'English',
    tuaEmail: 'Mail per la newsletter', iscriviti: 'Iscriviti',
    nlOk: 'Quasi fatto: ti ho scritto, conferma dalla mail.', nlNota: 'Iscrivendoti accetti la', nlNotaLink: 'privacy', nlNotaFine: '. Ti cancelli quando vuoi.', nlNonValida: 'Scrivi un indirizzo email valido.', nlErrore: 'Non è partita. Riprova tra un momento.',
    nlSpenta: 'La newsletter non è ancora collegata.',
    noteLegali: 'Note legali', privacy: 'Privacy', privacySoloEn: 'La privacy è disponibile solo in inglese.',
    apri: 'Apri', data: 'Data', luogo: 'Luogo', scopri: 'Scopri tutto il progetto',
    anno: 'Anno', materiali: 'Materiali', misure: 'Misure', daMisurare: 'da misurare', tecnica: 'Tecnica',
    foto: 'Foto', opere: 'opere', nuovoProgetto: 'Nuovo progetto', errore: 'Errore', vaiHome: 'Torna alla Home', nlCiSei: 'Grazie', nlConfermata: 'per la tua iscrizione. Riceverai poche email, ma buone.', nlTitolo: 'Iscrizione confermata',
    vediOpere: 'Dettagli di ogni opera.', altreOpere: 'Altre opere del progetto.', titoloHome: 'Artista contemporaneo a Berlino', titoloWork: 'Opere di Higle, artista contemporaneo', titoloAbout: 'Chi è Higle, artista nato a Torino', operaDi: 'opera di Higle', artista: 'Artista contemporaneo', torino: 'Torino', berlino: 'Berlino', privacyDescr: 'Come vengono trattati i tuoi dati, in un solo documento.',
    email: 'Email', ritratto: 'Ritratto di Higle', info: 'Più informazioni', cv: 'Scarica il portfolio',
    mbTrovato: 'Mi hai trovato.', mbStorie: 'Mettimi nelle storie per ricevere un’altra sorpresa.', mbVideo: 'Il cervelletto 3D che salta, gira e si ribalta', mbPassi: ['Fotografami dove mi hai trovato.', 'Mettila nelle tue storie.', 'Tagga @higlestudio.'], mbCopia: 'Copia @higlestudio', mbCopiato: 'Copiato', mbApri: 'Apri le storie', mbRicondivido: 'Ogni storia che mi tagga la ricondivido.', mbProgetto: 'Scopri l’intero progetto', mazzo: 'Le opere del progetto', mbVai: 'Vai', mbQr: 'Sei al computer? Inquadrami con il telefono: si aprono le storie di Instagram.',
  },
  en: {
    home: 'Home', archivio: 'Work', contatti: 'About', menu: 'Menu',
    altraLinguaNome: 'Italiano',
    tuaEmail: 'Email for the newsletter', iscriviti: 'Subscribe',
    nlOk: "Almost there: check your inbox to confirm.", nlNota: 'By subscribing you accept the', nlNotaLink: 'privacy policy', nlNotaFine: '. Unsubscribe anytime.', nlNonValida: 'Please enter a valid email address.', nlErrore: "It didn't go through. Try again in a moment.",
    nlSpenta: 'The newsletter is not connected yet.',
    noteLegali: 'Legal', privacy: 'Privacy', privacyRiga: 'How your data is handled, in a single document.', privacyLeggi: 'Read the privacy policy',
    apri: 'Open', data: 'Date', luogo: 'Venue', scopri: 'See the whole project',
    anno: 'Year', materiali: 'Materials', misure: 'Dimensions', daMisurare: 'to be measured', tecnica: 'Technique',
    foto: 'Photos', opere: 'works', nuovoProgetto: 'New project', errore: 'Error', vaiHome: 'Go to Home', nlCiSei: 'Thank you', nlConfermata: "for subscribing. You'll get few emails, but good ones.", nlTitolo: 'Subscription confirmed',
    vediOpere: 'Details of each work.', altreOpere: 'More works from the project.', titoloHome: 'Contemporary artist in Berlin', titoloWork: 'Works by Higle, contemporary artist', titoloAbout: 'About Higle, artist born in Turin', operaDi: 'a work by Higle', artista: 'Contemporary artist', torino: 'Turin', berlino: 'Berlin',
    email: 'Email', ritratto: 'Portrait of Higle', info: 'More information', cv: 'Download portfolio',
    mbTrovato: 'You found me.', mbStorie: 'Put me in your stories for another surprise.', mbVideo: 'The 3D little brain jumping, spinning and flipping', mbPassi: ['Take a photo of me where you found me.', 'Post it to your stories.', 'Tag @higlestudio.'], mbCopia: 'Copy @higlestudio', mbCopiato: 'Copied', mbApri: 'Open stories', mbRicondivido: 'I reshare every story that tags me.', mbProgetto: 'Discover the whole project', mazzo: 'The works of the project', mbVai: 'Go', mbQr: 'On a computer? Scan me with your phone to open your Instagram stories.',
  },
} as const;
