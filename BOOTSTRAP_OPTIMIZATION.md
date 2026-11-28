# Ottimizzazioni Bootstrap Italia

Next.js include i plugin importati da `bootstrap-italia` nei chunk JavaScript.

- `NavScroll` inizializza la navigazione e la sidebar sticky al montaggio.
- `VideoPlayer` inizializza il player e collega il consenso YouTube. YouTube e MP4 condividono il markup della trascrizione.

## Verifica

- Nelle pagine FAQ, verifica che l’indice segua lo scorrimento e che il menu si apra e si chiuda su mobile.
- Nelle pagine con video, verifica l’apertura della trascrizione e il consenso YouTube, anche dopo un cambio pagina.
