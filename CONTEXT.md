# Book2web — Context

Site companion pentru cartea despre **diaconi** (ediția în română, sursa: `deacons-romanian.epub`).

## Ce e decis

- **Publicul**: adulți, de obicei peste 30 de ani. Tonul și designul sunt sobre, nu copilărești.
- **Sursa**: EPUB-ul primit (încă necitit în detaliu).
- **Arta**: paleta și stilul vizual vin de pe coperta cărții.
- **Două moduri de lectură**:
  - **Recap**: rezumatul întregii cărți, cam 5 minute de citit.
  - **Capitol cu capitol**: o recenzie mai lungă pentru fiecare capitol.
- **Interactivitate**: mini-jocuri sau vizualizări legate direct de conținut.
  Exemplu: „diaconii sunt la fel ca prezbiterii” → două siluete puse pe același rând.

## Glosar

| Termen | Sens în acest proiect |
|---|---|
| Recap | Modul scurt, ~5 min, al întregii cărți |
| Capitol cu capitol | Modul lung, câte o pagină pe capitol |
| Interacțiune | O componentă mică și jucabilă care ilustrează o idee din carte |

## Întrebări deschise

Vezi secțiunea „Decizii” de mai jos; se completează pe măsură ce răspunzi.

## Decizii

1. **Găzduire**: GitHub Pages, site static publicat din `mihaidm/book2web`.
2. **Context de folosire**: studiu în biserică (grupuri, prezbiteri). Site-ul trebuie să ajute discuția în grup, nu doar lectura individuală.
3. **Interacțiuni**: toate tipurile, adică vizualizări animate, mini-jocuri (drag & drop, sortare, potrivire) și quiz-uri.
4. **Limbă**: doar română.
5. **Drepturi / vizibilitate**: site privat, doar pentru grup. ⚠️ Intră în conflict cu decizia 1 (vezi mai jos).
6. **Discuție**: 3–5 întrebări la finalul fiecărui capitol **și** un ghid separat pentru liderul de studiu.
7. **Progres**: salvat local în browser (localStorage), fără conturi.
8. **Dispozitiv principal**: telefonul. Designul pornește de la mobil, iar jocurile se joacă prin atingere.

### Conflict: GitHub Pages vs. site privat
Un site GitHub Pages este **public pentru oricine are linkul**, chiar dacă repo-ul e privat.
Pages dintr-un repo privat cere în plus un cont GitHub plătit. Restricția de acces e disponibilă doar pe Enterprise Cloud.

**Rezolvat (9)**: link nelistat. Rămânem pe GitHub Pages, cu `noindex` și `robots.txt` care blochează indexarea.
Nu e o protecție reală: oricine primește linkul poate vedea site-ul.

9. **Confidențialitate**: link nelistat (vezi mai sus).
10. **Recap**: o singură pagină cu scroll. Animațiile pornesc pe măsură ce cititorul avansează.
11. **Conținut**: Claude scrie tot (rezumatele, recenziile pe capitole, întrebările), iar utilizatorul corectează.
13. **Seria**: site-ul are aspectul seriei 9Semne (vezi `docs/design.md`). Cartea despre **prezbiteri** (Jeramie Rinne) e carte-pereche: o folosim acum ca referință, iar mai târziu primește propriul companion pe aceeași structură. Arhitectura trebuie să permită mai multe cărți.
14. **Textul cărților nu intră în repo.** EPUB-urile și textul extras rămân în afara git. În site intră doar rezumatele scrise de noi și citate scurte.

15. **Repo public** (din decembrie 2026). Asta rezolvă problema cu Pages. Publicarea se face prin GitHub Action, la fiecare push pe branch-ul implicit.
17. **Regula de conținut**: nu includem nimic ce nu e în carte sau în Biblie. Site-ul nu e un studiu exhaustiv al temei. Se limitează la ce spune cartea. Întrebările de discuție și quiz-urile sunt formulate de noi, dar trebuie să se sprijine doar pe carte și pe textul biblic.
16. **Capitole gata pentru recenzie**: toată cartea (Introducere, cap. 1–6, Încheiere, Anexa 2) și Recap. Fiecare capitol are rezumat de 30 de secunde, recenzie, exerciții, quiz și întrebări de discuție. Anexa 1 așteaptă decizia. Anexa 2 e reformulată, nu copiată (vezi 14).
18. **Formate de interactivitate**: catalogul F1–F9 și harta pe capitole sunt în `docs/research-interactivitate.md`. Componente gata: `Predict`, `DeaconThroughTime`, `Cloze`, `Reflect`, `Recall`. Cel mult 2 jocuri clasice pe capitol; formatele ușoare nu intră în limită.
12. **Tehnologie**: Astro, cu conținutul în fișiere Markdown. Interacțiunile sunt componente separate. Publicarea pe Pages se face printr-un GitHub Action.

## Arhitectură propusă

```
src/
  content/
    recap.md               ← textul pentru Recap
    chapters/01-....md     ← câte un fișier pe capitol (frontmatter: titlu, nr, întrebări)
    leader-guide.md        ← ghidul pentru liderul de studiu
  components/interactions/ ← câte o componentă pe interacțiune (ex. SameRank.astro)
  pages/
    index.astro            ← alegerea modului: Recap / Capitol cu capitol
    recap.astro
    capitol/[slug].astro
    ghid-lider.astro
public/cover/              ← coperta și elementele de artă extrase din EPUB
```

Interacțiunile se inserează în Markdown ca directive, de exemplu `:::same-rank`, ca să poată fi mutate fără cod.

## Pașii următori

1. ✅ Coperta și paleta: vezi `docs/design.md`.
2. ✅ Harta capitolelor și interacțiunile propuse: vezi `docs/plan-continut-diaconii.md`. **Așteaptă aprobarea.**
3. Facem scheletul Astro, deploy-ul pe Pages și modul `noindex`.
4. Construim un capitol-pilot complet (text + interacțiune + quiz + întrebări) și îl validăm pe telefon.
5. Extindem la restul capitolelor, Recap și ghidul pentru lider.

19. **A doua carte: *Prezbiterii bisericii*** (Jeramie Rinne). Aceeași structură, la `/prezbiterii`. Harta cărții, legăturile dintre capitole și planul de interactivitate sunt în `docs/plan-continut-prezbiterii.md`. Paginile sunt comune (`src/pages/[book]/…`). Recap-ul fiecărei cărți rămâne pagină proprie. Legăturile spre cartea-pereche apar în cardul `CrossRef`.

20. **Prezbiterii, gata (decembrie 2026).** Introducere, capitolele 1–8, încheiere și recap. Fiecare pagină a trecut printr-o verificare față de textul cărții. Exerciții create special pentru această carte: `ThreeNames` (intro), `OneMany` (cap. 6, „o biserică, mai mulți prezbiteri”), `Pearls` (cap. 7, „lănțișorul de perle”). Fiecare capitol începe cu un `Recall` din capitolele anterioare și trimite, prin `CrossRef`, la capitolul potrivit din *Diaconii*.

21. **Povești cu derulare (scrollytelling)**: componenta generică `ScrollStory` (slot `stage` cu SVG; rădăcina primește `data-state`, iar elementele cu `data-k` se aprind progresiv). Folosită la Prezbiterii în introducere (`Shepherds`: păstorii lui Dumnezeu), cap. 5 (`SaulStory`: cei doi Saul) și cap. 8 (`LukePrayers`: rugăciunile din Luca). Diaconii păstrează `DeaconThroughTime` (cap. 1) și `Descent` (cap. 6).
