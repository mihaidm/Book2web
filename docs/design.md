# Design: sistemul vizual al seriei 9Semne

Sursa: copertele din EPUB-uri. Site-ul magnagratia.org nu a putut fi accesat din sesiunea de lucru, așa că am analizat doar coperta cărții despre diaconi și pe cea a cărții despre prezbiteri.

## Ce au în comun copertele seriei
- Un **fundal plin** într-o culoare proprie fiecărei cărți, plus o **nuanță închisă** a aceleiași culori. Nuanța închisă apare în cercul cu subtitlul și în banda cu autorul.
- **Titlul** e scris cu majuscule, într-un font sans **condensat și îngroșat**, alb.
- Siglă: pătratul negru „IX” + „9Semne” + „ZIDIND BISERICI SĂNĂTOASE”, cu litere spațiate.
- **Ilustrație de tip schiță în cărbune**: siluete simple, fără fețe, care stau la masă sau slujesc. Din acest stil vin „omuleții” din interacțiuni.

## Paleta (eșantionată de pe coperte)

| Token | Diaconii | Prezbiterii |
|---|---|---|
| `--book` (fundal copertă) | `#6A79BA` | `#7E5843` |
| `--book-dark` (cerc, bandă) | `#373C64` | `#45301F` |
| `--ink` (linia schiței) | `#1E2140` | `#231917` |

Culori comune ale seriei:
- `--paper` `#F6F4EF` (fundalul pentru lectură, cald, nu alb pur)
- `--text` `#1C1C1E`
- `--muted` `#6B6B70`
- `--white` `#FFFFFF`

Regula: culoarea cărții apare în **antet, în accente și în ilustrații**. Textul lung stă pe `--paper`, ca să fie ușor de citit pe telefon. Când apare cartea despre prezbiteri, se schimbă doar `--book*`.

## Tipografie
- Titluri: **Oswald** (Google Fonts). E condensat și bold, apropiat de fontul de pe copertă și are diacritice românești (ș, ț, ă, î, â).
- Text: **Source Serif 4**, pentru lectură lungă. E un font serif sobru, potrivit publicului de peste 30 de ani.
- Mărimea de bază: 18px pe mobil, cu linii aerisite (1.6).

## Ilustrații și „omuleții”
- Siluete desenate în SVG în stilul schiței de pe copertă: contur, fără umplere, linie ușor neregulată (filtru SVG de tip „rough”).
- Coperta în sine e folosită doar în pagina de start și în antet.
- Animațiile sunt discrete și lente (200–400 ms). Se respectă setarea `prefers-reduced-motion`.
