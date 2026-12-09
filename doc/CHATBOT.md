# Configurazione del chatbot

[↩ README](../README.md)

Il componente `src/components/ChatbotWidget.tsx` carica il widget del chatbot
(assistente virtuale RAG) usando le seguenti variabili d'ambiente pubbliche:

| Variabile                        | Uso                                                 |
| -------------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_CHATBOT_LOADER_URL` | URL dello script `loader.js` del widget             |
| `NEXT_PUBLIC_CHATBOT_WIDGET_ID`  | Valore dell'attributo `data-widget-id` dello script |

Se una delle due variabili è assente o vuota, il chatbot non viene caricato.

Il loader crea un pulsante fisso in basso a destra, dentro uno shadow DOM, e ne
legge la posizione dalle variabili CSS `--teseo-launcher-right` e
`--teseo-launcher-bottom`, impostate in `src/app/globals.scss`: il pulsante
occupa la posizione del BackToTop di Bootstrap Italia e, quando questo è
visibile, si sposta sopra di esso.

## Collaudo

Il file [`.env.dist`](../.env.dist) contiene i valori di collaudo:

```dotenv
NEXT_PUBLIC_CHATBOT_LOADER_URL=https://rag-padigitale2026-test.innovazione.gov.it/widget/v1/loader.js
NEXT_PUBLIC_CHATBOT_WIDGET_ID=padigitale
```

Per lo sviluppo locale copiarli nel proprio `.env`; per i deployment di
collaudo configurarli nelle variabili dell'ambiente corrispondente su Vercel.

## Produzione

Impostare le stesse variabili nell'ambiente **Production** di Vercel con i
valori del servizio di produzione.

Le variabili `NEXT_PUBLIC_*` vengono incluse nel codice del browser durante la
build: configurarle prima della build ed eseguire una nuova build e un nuovo
deployment dopo ogni modifica. Il solo riavvio del server non aggiorna i valori.
Questi parametri sono pubblici e non devono contenere credenziali.
