# Solaria

Skin e script del forum **Solaria** (solariaprove.forumfree.it), un GDR play by forum urban fantasy ispirato a
*Zodiac Academy* di Caroline Peckham e Susanne Valenti (con un tocco di *Fate: The Winx Saga*): Solaria, il mondo
specchio dove regnano i Fae, nell'anno accademico **2026-2027**. Solo personaggi originali. Zodiac Academy, le quattro
Case (Aer, Ignis, Terra, Aqua), gli Ordini, i dodici segni e un erede al trono dei Vega.

Il motore (barra in alto, pannelli, piu' personaggi per account con "Chi scrive?", Tocca a te, calendario delle
giocate, registro dei personaggi, profilo, la tagboard come chat) deriva dai forum precedenti di Skylark; identita'
grafica, homepage, scheda, Firmamento, sistema di gioco e dettagli sono nuovi.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `sol-boot.js` | Avvio: dati salvati, tema, ingresso riservato (il cancello di ferro sotto le stelle) | Riquadro "in cima", per primo |
| `sol.css` | Tutta la grafica del forum (Notte stellata e Giorno solare), homepage compresa | Riquadro "in cima" |
| `sol.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e nelle pagine
di errore, dove ForumFree non carica i riquadri HTML.

## L'identita'

- **Notte stellata** (predefinita): blu mezzanotte, velluto viola, oro champagne. Dietro le pagine c'e' un cielo vero
  che respira, con qualche stella cadente. **Giorno solare**: avorio, oro di miele, raggi e pulviscolo dorato.
  Il pulsante con il sole e la luna, in alto a destra, cambia tema (l'alba, o la notte che scende).
- La barra in alto e' **la volta celeste**: al centro un medaglione con la ruota dello zodiaco che gira attorno al
  sole (o alla luna); porta al Firmamento.
- I gruppi di sezioni sono **costellazioni**: il numero in una stella d'oro, il nome in Italiana, il motto in corsivo.
- Le sezioni sono **vetrate**: tre finestre ad arco con le icone di soeurdelune e darleygraphs (Tumblr), sullo sfondo
  sfocato della prima. Le **Quattro Case** sono carte dei tarocchi nel colore dell'Elemento.
- I ritratti sono **finestre ad arco** con la cornice d'oro e il colore della Casa.
- Caratteri: Italiana (titoli), EB Garamond (testo), Cormorant Garamond (racconto), Josefin Sans (etichette),
  Pinyon Script (corsivi), DM Mono (date), Noto Sans Symbols (i segni zodiacali).

## La homepage

Il cielo di Solaria con la grande ruota dello zodiaco; le **Effemeridi** (la data di oggi, il periodo dell'anno
accademico, il Sole e la Luna nei segni veri, la fase della luna disegnata, quanto manca alla luna piena, al prossimo
solstizio o equinozio e alla Nebula Inquisition); **l'oroscopo del giorno** per i dodici segni (cambia ogni giorno,
uguale per tutti); **la Coppa delle Case** (i punti si scrivono in `data-sol-cup` nel riquadro homepage, gli studenti
si contano da soli); la bacheca, le ultime attivita', chi c'e' sotto lo stesso cielo, il Consiglio e le nuove stelle.

## Il Firmamento

`/?sol=firmamento`: la pagina dell'Osservatorio. La ruota con il Sole e la Luna nella posizione vera, i dodici segni
(ognuno con le sue icone, luce e ombra, cosa significa a Solaria e l'oroscopo di oggi), i quattro Domini, "trova il
tuo segno", il Legame delle stelle tra due segni e la luna dei prossimi trenta giorni.

## Il sistema: Sotto le Stelle

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Tre attributi, dodici azioni** da 0 a 4: *Luna* (Braccare, Studiare, Osservare, Plasmare), *Sole* (Destreggiarsi,
  Sgattaiolare, Combattere, Scatenare), *Stelle* (Incanalare, Dominare, Frequentare, Ammaliare).
- **Potenza** da 1 a 5 (Fioca, Luminosa, Radiosa, Celeste, Regale), **Esaurimento** da 0 a 9, fino a quattro **Crepe**.
- **Ordini**: sedici, ognuno con il suo modo di ricaricarsi e tre **Doni** (`ORDERS` in `sol.js`). Nella scheda
  basta il nome del Dono: la skin aggiunge l'effetto.
- **Il Favore delle Stelle**: l'oroscopo del giorno indica una stella favorevole (+1 dado una volta) e una avversa.

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe `Campo: valore`.
Campi letti: Nome, Ritratto, Volto, Citazione, Soprannome, Casa, Ruolo, Anno, Eta', Data di nascita (il segno si
calcola da solo), Segno, Elementi, Affinita', Ordine, Potenza, le dodici azioni, Esaurimento, Crepe, Doni, Legame,
Famiglia, Provenienza, Interpretato da, Moodboard. Parti del racconto (in grassetto): Aspetto, Carattere, Storia,
Magia, Il legame, Segreti, Legami.

Ogni account puo' avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`).

## Il Libro delle Stelle

Le discussioni della sezione si scrivono in BBCode semplice e la skin le impagina come capitoli: una riga tutta in
grassetto = una parte; `- ` = elenco (con `- [b]Nome[/b]: testo` diventano schede); `> ` = nota. Una riga
`[tabella: azioni]` (oppure `dadi`, `ordini`, `doni`, `segni`, `case`, `elementi`, `potenza`, `crepe`) diventa una
tabella costruita dai dati del sistema. L'ordine dei capitoli e' in `WG_CONFIG.codex`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Nessun logo o testo dei libri: tutto e' scritto con parole nostre; simboli, ruote e stelle sono disegnati in codice.
- Icone: soeurdelune e darleygraphs su Tumblr (restano sui loro server).
- Sotto le Stelle: basato su Blades in the Dark (One Seven Design, John Harper), licenza Creative Commons
  Attribuzione 3.0 (http://creativecommons.org/licenses/by/3.0/). Testi scritti con parole nostre.

Codice di Skylark. Tutti i diritti riservati.
