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
11. **Conținut**: utilizatorul scrie rezumatele și întrebările. Claude construiește site-ul și interacțiunile.
    *(De confirmat: EPUB-ul servește atunci doar ca sursă pentru interacțiuni și structura capitolelor?)*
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

1. Extragem coperta din EPUB și stabilim paleta de culori și fonturile (design tokens).
2. Citim EPUB-ul și facem lista capitolelor. Propunem 1–2 interacțiuni pe capitol, pe care le aprobi.
3. Facem scheletul Astro, deploy-ul pe Pages și modul `noindex`.
4. Construim un capitol-pilot complet (text + interacțiune + quiz + întrebări) și îl validăm pe telefon.
5. Extindem la restul capitolelor, Recap și ghidul pentru lider.
