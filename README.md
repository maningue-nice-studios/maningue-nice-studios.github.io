# Maningue Nice Studios

**▶ Visit the studio · Visita o estúdio: <https://maningue-nice-studios.github.io/>**

Maningue Nice Studios is our household game studio. This is its home page: every game, how far along it is, where to play it, and who makes them. In English and Portuguese.

## Play our games · Joga os nossos jogos

- **Giants of Tofo:** <https://nlauchande.github.io/giants-of-tofo/>
- **Giants of Mozambique:** <https://maningue-nice-studios.github.io/giants-of-mozambique/>
- **Ponto Final:** <https://maningue-nice-studios.github.io/ponto-final/>
- **Tchova Xita Duma Race!!:** <https://maningue-nice-studios.github.io/tchova-xita-duma-race/>
- **Corre, Corvo!** (the crow game): <https://maningue-nice-studios.github.io/crow-game/>
- **Rolamentos:** <https://maningue-nice-studios.github.io/rolamentos/>

## The page itself

It is plain HTML, CSS and JavaScript. There is nothing to build. To see it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Change something

Nearly everything you would want to change is in [`games.js`](games.js):

- **A link:** `LINKS`, at the top. Each game has a `play` and a `code` address.
- **How far a game is:** set its `status` to `play`, `soon`, `build`, `idea` or `planned`. With `soon` or `build`, the page checks the game's address by itself and shows the Play button once the game is online.
- **How to play:** each street game has a `how`, and Giants of Mozambique has `GIANTS_HOW`. `touch` shows on phones and tablets, `keys` on computers. If a game's controls change, change them here too.
- **A flight in Giants of Mozambique:** `FLIGHTS` has the ones with a picture, and `MORE_FLIGHTS` the others, from north to south. A flight without a `place` says Planned, and gets its Play button by itself once the game online has it.
- **The words:** each one is there twice, in English (`en`) and Portuguese (`pt`).
- **Who takes turns in the big picture at the top:** `TURNS`. The games and some of the giants follow each other, seven seconds each (`LONG` in `site.js`). They stop at the first touch. A new one also needs a drawing in `tools/draw.mjs`, marked with its name.
- **What the cobrador shouts:** `SHOUTS`. Press the chapa to hear the horn.

## Counting visits

[`visits.js`](visits.js) counts visits to this page and to all the games with [GoatCounter](https://www.goatcounter.com): how many people come, from where, who presses play and who plays to the end. There are no cookies, GoatCounter keeps no IP addresses, and no name a player types is ever sent.

- **To switch it on:** write the name of the GoatCounter site in `SITE`, at the top of `visits.js`. The games load this same file, so that is the only place. While it is empty, nothing is sent.
- **To leave yourself out:** open the page once with `#toggle-goatcounter` at the end of the address, in each browser you use. Doing it again counts you again.
- **To see which shared link people used:** add `?ref=` and a word to it, such as `?ref=whatsapp`.

## The pictures

The drawings are made by code. `tools/cast.mjs` holds the characters (chapa, tchova, crow, plane, lion, dugong, elephant, turtle, people), `tools/draw.mjs` puts them into scenes, `tools/team.mjs` draws the three of us, and `tools/ink.mjs` holds the colours. After a change:

```
cd tools
npm install
node draw.mjs
node team.mjs
```

That writes the files in `art/` and the big picture inside `index.html`. The look comes from Mozambican capulanas: a round picture in a scalloped frame, lettering over it, and a patterned border.

## Credits

- **Giants of Mozambique** grew out of Giants of Tofo, which is built on [Cape of Good Shots](https://github.com/karischoonbee/overstrand_photography_sim) by [karischoonbee](https://github.com/karischoonbee), which is based on [Mabamba](https://github.com/soldierinwhite/mabamba) by [soldierinwhite](https://github.com/soldierinwhite).
- The four photographs in `art/` are screenshots of Giants of Mozambique. Its satellite pictures contain modified Copernicus Sentinel data 2026. All its sources are listed in [its read-me](https://github.com/maningue-nice-studios/giants-of-mozambique#readme).
- Lettering: Rammetto One and Andika, both under the SIL Open Font License, cut down to the letters the page needs. The licences are in `fonts/`.

Made with [Claude Code](https://claude.com/claude-code).
