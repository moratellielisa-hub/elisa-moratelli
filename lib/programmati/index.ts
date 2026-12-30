import type { Article } from "../articles";
import a1 from "./2027-01-05-cambiare-consulente-del-lavoro.json";
import a2 from "./2027-01-07-scadenze-datore-di-lavoro-inizio-anno.json";
import a3 from "./2027-01-12-autoliquidazione-inail-guida.json";
import a4 from "./2027-01-14-ferie-non-godute-obblighi-azienda.json";
import a5 from "./2027-01-19-assumere-lavoratori-stagionali-trentino.json";
import a6 from "./2027-01-21-periodo-di-prova-regole-durata.json";
import a7 from "./2027-01-26-dimissioni-telematiche-fatti-concludenti.json";
import a8 from "./2027-01-28-apprendistato-trentino-guida-aziende.json";

// Un file per articolo. Ognuno compare sul sito da solo nel giorno scritto in "date"
// (martedì e giovedì). Per aggiungerne uno: nuovo file JSON, import e voce in elenco.
export const articoliProgrammati: Article[] = [a1, a2, a3, a4, a5, a6, a7, a8];
