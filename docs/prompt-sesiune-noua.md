# Prompt pentru o sesiune nouă

Fișierul are două variante. Copiază în sesiunea nouă doar varianta de care ai nevoie, adică tot ce e între liniile `---8<---`.

- **Varianta A**: construiești de la zero un site companion pentru o carte nouă, la fel ca Book2web.
- **Varianta B**: continui lucrul în repo-ul Book2web, unde există deja cele două cărți.

În ambele cazuri atașezi EPUB-ul (sau PDF-ul) cărții la primul mesaj.

---8<--- VARIANTA A: proiect nou ---8<---

Vreau să construim împreună un **site companion interactiv, în limba română**, pentru cartea atașată.
Tu scrii tot conținutul și codul. Eu citesc, corectez și decid. Vorbim în română.

## 1. Pentru cine și cum se folosește

- Publicul sunt **adulți, de obicei peste 30 de ani**. Tonul și designul sunt sobre, curate și fără nimic copilăresc.
- Site-ul se folosește la **studiu în biserică**: grupuri mici, prezbiteri, membri. Trebuie să ajute **discuția în grup**, nu doar lectura individuală.
- Dispozitivul principal este **telefonul**. Pornești designul de la mobil, iar toate jocurile se joacă prin atingere.
- Limba site-ului este doar româna, cu diacritice corecte (ș, ț cu virgulă) și ghilimele românești „…”.
- Progresul se salvează doar local, în `localStorage`. Nu există conturi.

## 2. Regula de conținut (cea mai importantă)

> Nu include nimic din ce nu e în carte sau în Biblie. Scopul totuși nu e să facem un review exhaustiv, ci să ne rezumăm la cartea aceasta.

Ce înseamnă concret:

- Fiecare afirmație de pe site trebuie să se sprijine pe carte sau pe textul biblic. Nu adaugi teologie, istorie sau exemple din afară.
- Quiz-urile, întrebările de discuție și exercițiile le formulăm noi, dar ele verifică doar ce spune cartea.
- Versetele le citezi exact: întâi în forma din carte, iar dacă nu apar acolo, din Cornilescu. Dacă nu ești sigur de o formulare, spune-mi.
- **Textul cărții nu intră în repo.** EPUB-ul și textul extras stau în scratchpad, în afara git. Pe site ajung doar rezumatele scrise de noi și citate scurte.

## 3. Tehnologie și publicare

- **Astro + `@astrojs/mdx`**: câte un fișier MDX pe capitol, iar interacțiunile sunt componente `.astro` cu JS simplu, fără framework.
- Fonturi prin `@fontsource`: un font condensat pentru titluri (ex. Oswald) și un serif pentru text (ex. Source Serif 4).
- Site-ul se publică pe **GitHub Pages** printr-un GitHub Action, la fiecare push pe branch-ul de lucru și pe `main`. Pașii: `npm ci`, apoi `npm run build`, apoi `upload-pages-artifact` cu `dist`, apoi `deploy-pages`.
- În `astro.config` pui `site: 'https://<user>.github.io'` și `base: '/<Repo>'`. Toate linkurile interne trec prin `import.meta.env.BASE_URL`.
- **Link nelistat**: `<meta name="robots" content="noindex, nofollow">` în layout și `robots.txt` cu `Disallow: /`. Spune-mi clar că asta nu e o protecție reală.
- După fiecare push, verifici deploy-ul:
  `gh api "repos/<owner>/<repo>/actions/runs?per_page=1" --jq '.workflow_runs[0] | "\(.head_sha[0:7]) \(.status) \(.conclusion)"'`
  Aștepți până rularea are SHA-ul tău și e `completed`, apoi îmi spui rezultatul.
- Faci commit și push doar pe branch-ul indicat de sesiune. Nu deschizi PR-uri decât dacă ți le cer.

## 4. Arhitectură (gândită de la început pentru mai multe cărți)

```
src/data/books.ts                 ← cărțile: slug, titlu, autor, copertă, ilustrație, temă de culori, capitole (available)
src/content/<carte>/<slug>.mdx    ← câte un fișier pe capitol (introducere, 1…N, incheiere, anexe)
src/pages/index.astro             ← alegerea cărții
src/pages/[book]/index.astro      ← pagina cărții: hero cu ilustrația de pe copertă, cardurile Recap / Capitol cu capitol, cuprins
src/pages/[book]/capitol/[slug].astro ← pagina de capitol (glob pe ../../../content/*/*.mdx)
src/pages/<carte>/recap.astro     ← recap-ul, câte o pagină proprie pentru fiecare carte
src/components/                   ← componentele generice (vezi §6)
src/components/interactions/      ← interacțiunile făcute pentru o idee anume din carte
src/lib/shuffle.ts                ← amestecare deterministă a variantelor (vezi §7)
docs/                             ← design, planuri de conținut, cercetarea despre interactivitate
CONTEXT.md                        ← deciziile numerotate și glosarul; îl actualizezi la fiecare decizie
```

- **Design**: paleta și stilul vin de pe coperta cărții. Extragi coperta și schița din EPUB și scrii `docs/design.md`.
- Variabilele CSS globale sunt `--book`, `--book-dark`, `--ink`, `--paper`, `--card`, `--text`, `--muted`, `--line`, `--ok`, `--ok-bg`, `--no`, `--no-bg`, `--radius`, `--head`, `--body` și `--ease`. Fiecare carte își setează `--book`, `--book-dark` și `--ink`.
- Imaginile primesc `max-width:100%; height:auto`. Fără `height:auto`, atributul `height` le întinde pe telefon.
- Cheile din `localStorage` au forma `b2w:<carte>:<id>`, iar id-urile componentelor sunt unice pe carte.

## 5. Cum arată un capitol (șablonul)

1. **Rezumat în 30 de secunde**, sus, într-un card.
2. **Recall**: 1–2 întrebări din capitolele anterioare (repetare spațiată). Introducerea nu are Recall.
3. **Predict** (opțional): o întrebare înainte de lectură, la care cititorul ghicește, apoi primește răspunsul din carte.
4. **Recenzia capitolului**: proză scurtă, cu titlurile `###` în ordinea din carte. Cuprinde ideile principale, exemplele autorului și citate scurte.
5. **Interacțiunile**, puse în text exact acolo unde ilustrează o idee. **Cel mult 2 jocuri clasice pe capitol** (Sort, Match, Sequence, jocuri custom). Formatele ușoare nu intră în limită: Predict, Recall, Reflect, Cloze, Contrast, Timeline, SelfCheck și ScrollStory.
6. **CrossRef**: un card spre cartea-pereche, dacă există una în serie. Folosești „probabil” acolo unde legătura e o deducție.
7. **Quiz**: 4–6 întrebări cu câte 4 variante și explicație.
8. **Discuție**: 3–5 întrebări pentru grup.
9. **SelfCheck**: o autoevaluare personală, cu un grup separat „Pentru membri / Dacă nu ești candidat”, ca să fie utilă și celor care nu au rolul descris în carte.

## 6. Catalogul de componente

**Generice**, în `src/components/`:

| Componentă | Ce face |
|---|---|
| `Predict` | Ghicești înainte de lectură, apoi vezi răspunsul. |
| `Recall` | Repetare din capitolele anterioare. |
| `Reflect` | Răspunzi în scris, iar răspunsul se salvează local. |
| `Cloze` | Completezi un text cu spații libere. |
| `Contrast` | Două coloane pentru „X vs. Y”. |
| `Timeline` | Repere în timp. |
| `Sort` | Pui fiecare element la categoria lui. La final afișează un rezumat permanent „Pe scurt” cu elementele `ok` din fiecare categorie, ca ideea să rămână și după joc. |
| `Match` | Potrivești perechi. |
| `Sequence` | Pui pașii în ordine. |
| `Quiz` | Primește `book` și `id`. |
| `Discussion` | Întrebările pentru grup. |
| `CrossRef` | Legătura spre cartea-pereche. |
| `Figure` | Siluete sau scene SVG simple. |
| `Stories` | Cazurile și exemplele autorului. |
| `SelfCheck` | Autoevaluarea, pe grupuri. |
| `ScrollStory` | Povestea se derulează pas cu pas (vezi mai jos). |
| `SeriesBar` | Bara seriei. |

`ScrollStory` primește `steps: {s, when, title, body}`. În slotul `stage` pui un SVG. Un IntersectionObserver cu `rootMargin: '-45% 0px -45% 0px'` urmărește pașii și setează pe rădăcină `data-state` și `data-i`. Elementele cu `data-k ≤ i` primesc clasa `lit`, iar cel curent primește `cur`. Scena rămâne fixă (`sticky`) cât derulezi.

**Interacțiunile custom** ilustrează o idee anume din carte. Exemplul de bază: „diaconii sunt la același nivel cu prezbiterii”, arătat ca două siluete pe același rând. Altele, din cărțile deja făcute:

- `SameRank`
- `DeaconThroughTime`, o poveste cu derulare
- `SevenNames`
- `EphesiansMatch`
- `ThreeNames`
- `OneMany`
- `Pearls`
- `Shepherds`, `SaulStory` și `LukePrayers`, povești cu derulare

**Formatele de laborator**, încă în testare:

- `TapText`: atingi cuvintele-cheie dintr-un pasaj.
- `Branch`: un scenariu cu alegeri.
- `Watch`: o scenă cu zone de atins.
- `Relay`: transmiterea mai departe, după 2 Tim 2:2.
- `Growth`: slidere.
- `OneArticle`: comuți o lectură gramaticală.

Înainte să alegi formatele, scrii `docs/research-interactivitate.md`: un catalog de formate (F1–F9) cu argumente din cercetarea despre învățare (retrieval practice, predicție, elaborare, spacing) și o hartă care spune ce format merge la ce capitol.

## 7. Calitatea quiz-urilor (lecții învățate)

- Variantele se **amestecă la build**, determinist, cu `shuffleOptions(seed, options, answer)` (hash FNV + xorshift, iar seed-ul e textul întrebării). Răspunsul corect trebuie să fie distribuit echilibrat pe pozițiile 0–3.
- **Fără bias de lungime**: răspunsul corect nu trebuie să fie, de regulă, varianta cea mai lungă. Variantele greșite trebuie să fie plauzibile și cam la fel de lungi.
- Variantele greșite nu trebuie să conțină afirmații pe care cartea le-ar putea susține.

## 8. Lecții din review

- **Nu ascunde ideile principale în jocuri.** Orice listă esențială (ex. cele șase obiceiuri, tipurile de oi) apare și în proză. Jocul doar o exersează.
- Un Sort sau un Match care predă ceva lasă în urmă un rezumat vizibil.
- Folosește povești cu derulare acolo unde cartea are un fir narativ (un personaj în timp, o succesiune de scene), nu doar într-un singur capitol.
- La SVG-urile animate, nu combina atributul `transform` cu `transform` din CSS, pentru că se suprascriu.
- Fiecare capitol care vorbește despre lideri are și o parte pentru membri.

## 9. Fluxul de lucru

1. **Extragi textul**: dezarhivezi EPUB-ul în scratchpad (nu în repo) și faci câte un `.txt` pe capitol. Notezi ce fișier corespunde fiecărui capitol.
2. **Scrii planul de conținut** în `docs/plan-continut-<carte>.md`: harta cărții, ideea principală a fiecărui capitol, legăturile dintre capitole (pentru Recall), legăturile cu cartea-pereche (pentru CrossRef) și interacțiunile propuse. **Aștepți aprobarea mea.**
3. Faci scheletul Astro, deploy-ul și modul `noindex`.
4. Faci un **capitol-pilot complet**, apoi te oprești pentru validarea mea pe telefon.
5. Lucrezi capitol cu capitol. După fiecare capitol:
   - Rulezi `npm run build`.
   - Pornești `astro preview`.
   - Faci capturi cu Playwright pe un telefon emulat (iPhone): pagina întreagă și fiecare interacțiune, după ce a fost jucată.
   - Rulezi un smoke test pe toate paginile: status 200, fără overflow orizontal, fără erori în consolă.
   - Un **agent de fact-check, în fundal**, compară pagina cu textul capitolului. Verifică orice afirmație fără sursă, versetele citate inexact și variantele de quiz ambigue. Aplici corecturile.
   - Faci commit, push și verifici deploy-ul.
6. Faci **Recap-ul**: o singură pagină de ~5 minute, cu scroll, în care elementele apar pe măsură ce derulezi.
7. Faci un **review complet** al adaptării, cu propuneri numerotate, ca să aleg eu ce implementăm.
8. Actualizezi `CONTEXT.md` după fiecare decizie, cu numărul ei.

Pentru început, citește cartea, propune-mi designul extras de pe copertă și planul de conținut. Pune-mi întrebările de clarificare în bloc, cu variante de răspuns.

---8<--- sfârșit varianta A ---8<---


---8<--- VARIANTA B: continuare în Book2web ---8<---

Lucrăm în continuare la **Book2web** (`mihaidm/book2web`). E un site companion interactiv, în română, pentru două cărți din seria 9Semne: *Diaconii* (Matt Smethurst) și *Prezbiterii bisericii* (Jeramie Rinne). Este publicat la https://mihaidm.github.io/Book2web/. Vorbim în română. Tu scrii, eu corectez.

**Înainte de orice, citește:**

- `CONTEXT.md`, cu deciziile 1–21; respectă-le pe toate.
- `docs/design.md`
- `docs/plan-continut-diaconii.md` și `docs/plan-continut-prezbiterii.md`
- `docs/research-interactivitate.md`
- `docs/prompt-sesiune-noua.md`, varianta A, unde sunt regulile complete: §2 conținut, §5 șablon, §7 quiz-uri, §8 lecții, §9 flux.

**Reguli scurte:**

- Nimic din afara cărții sau a Bibliei.
- Textul cărților nu intră în repo.
- Cel mult 2 jocuri clasice pe capitol.
- Quiz-urile au variantele amestecate (`src/lib/shuffle.ts`) și fără bias de lungime.
- Ideile principale apar și în proză, nu doar în jocuri.
- Push doar pe branch-ul de lucru, fără PR-uri. După push verifici deploy-ul cu `gh api …/actions/runs`.
- Verifici pe telefon cu Playwright (capturi și smoke test) și rulezi un agent de fact-check față de textul cărții.

**Textul cărților.** Dacă scratchpad-ul nu mai are textul extras, îți atașez din nou EPUB-urile. Le dezarhivezi în scratchpad și refaci câte un `.txt` pe capitol.

**Ce e deschis acum:**

1. **Laboratorul**: https://mihaidm.github.io/Book2web/prezbiterii/laborator/3/ (`src/lab/prezbiterii-3.mdx`, componentele din `src/components/lab/`). Conține 21 de formate puse toate în cap. 3. Îți spun eu care rămân. Pe cele alese le muți în capitolele reale, cu limita de jocuri, iar laboratorul îl ștergi sau îl păstrezi, cum decid.
2. **Ghidul pentru liderul de studiu** (decizia 6), câte unul pentru fiecare carte. Încă nu e făcut.
3. **Anexa 1 din *Diaconii***: așteaptă decizia mea.

Începe prin a-mi confirma, pe scurt, că ai citit contextul. Apoi întreabă-mă ce păstrăm din laborator.

---8<--- sfârșit varianta B ---8<---
