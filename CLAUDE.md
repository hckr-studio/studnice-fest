# studnicefest.cz – pravidla pro úpravy webu

## Nasazení
- Změny dohodnuté s Pavlem v konverzaci se commitují **rovnou do `main`** a pushují. Žádná větev ani pull request.
- Push do `main` = automatické nasazení na produkci přes Cloudflare Pages (trvá pár minut).
- Pavlův souhlas se změnou v konverzaci („ano“, „přidej to na web“, „nasaď“) je souhlas i s pushem do `main` a nasazením.
- Náhledové buildy Cloudflare u pull requestů padají vždy (chybí jim přístup k API novinek). Nejde o chybu změny; relevantní je jen stav buildu na commitu v `main`.

## Postup při změně
1. `git pull` (nebo `fetch` + rebase na `origin/main`), ať se nepřepíšou změny od hckr studia.
2. Úprava + rychlé ověření (viz níže).
3. Commit s českou zprávou ve stylu repozitáře, např. `Kapely: web pro Volant`, `Hero: …`, `Analytika: …`.
4. `git push origin main`.
5. Po pár minutách ověřit stav buildu „Cloudflare Pages“ u commitu (`gh api repos/hckr-studio/studnice-fest/commits/<sha>/check-runs`) a změnu na živém webu.

## Ověření před pushem
- Plný build (`yarn build`) potřebuje přístup k API novinek; v cloudové session obvykle nejde. Pak ověřit aspoň šablony parserem Nunjucks (`node_modules/@11ty/nunjucks`) a syntaxi inline JS.
- Yarn: pokud corepack nemůže stáhnout Yarn, použít `COREPACK_NPM_REGISTRY=https://registry.npmjs.org COREPACK_ENABLE_DOWNLOAD_PROMPT=0`.

## Kde co je
- Obsah festivalu, vstupenky, analytika: `src/data/global.mjs` (`analytics.gtmID` = GA4, `analytics.metaPixelID` = Meta Pixel 1493798349349757, stejný dataset jako NFCtron Tickets).
- Kapely: `src/data/artists/*.md`, fotky `src/cloudinary/artists/`, program `src/data/schedule.json`.
- Hlavní šablona (hlavička, měřicí kódy): `src/html/layouts/master.njk`.
- Jazykové verze: česky `/`, anglicky `/en/` (úvod) a `/en/info/` (důležité informace). Obě verze sdílí šablony `src/html/layouts/home.njk` a `layouts/info.njk`; stránka jen nastaví `lang`.
  - Fakta (termín, ročník `EDITION`, ceny, lineup, odkazy, `practical`) jsou **jen** v `src/data/global.mjs`. Texty jsou ve slovnících `src/data/i18n/cs.mjs` a `en.mjs` (v šablonách proměnná `t`); české texty hero/vibe/lineup zůstávají v `global.mjs`.
  - Text informací: `src/html/informace/text.md` (CZ) a `src/html/en/info/text.md` (EN) – ceny a odkazy se do nich vkládají proměnnými, nepřepisovat ručně.
  - Při změně českého textu, který má anglický protějšek, upravit i `en.mjs` / `en/info/text.md`.
