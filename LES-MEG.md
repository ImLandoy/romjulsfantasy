# Romjulsfantasy: slik får du spelet ut

Gjer stega i rekkjefølgje. Du treng ein Google-konto og ein GitHub-konto. Menynamna hos Firebase og GitHub kan vere litt annleis enn her.

## 1. Lag Firebase-prosjektet
1. Gå til https://console.firebase.google.com og lag eit nytt prosjekt. Google Analytics treng du ikkje.
2. Opne **Authentication**, trykk **Get started** og slå på **Email/Password**. La «Email link» vere av.
3. Opne **Firestore Database** og trykk **Create database**. Vel ein stad i Europa og **production mode**.
4. Opne fila `firestore.rules`. Byt ut `din-epost@eksempel.no` med e-posten du sjølv skal registrere deg med, med små bokstavar.
5. Lim heile innhaldet inn under **Firestore Database > Rules**, og trykk **Publish**.

## 2. Kople sida til Firebase
1. Opne **Project settings** (tannhjulet), gå til **Your apps** og vel nettapp (`</>`). Du treng ikkje Firebase Hosting.
2. Kopier `apiKey`, `authDomain`, `projectId` og `appId` inn i `config.js`.
3. Skriv ei kontaktadresse i `kontakt`. Ho blir vist i personvernerklæringa.

Verdiane i `config.js` er ikkje hemmelege. Det er reglane i steg 1 som vernar dataa.

## 3. Legg sida på GitHub
1. Lag eit nytt **offentleg** repository, til dømes `romjulsfantasy`.
2. Vel **Add file > Upload files**, dra inn alle filene frå mappa, og trykk **Commit changes**. Filene skal ligge rett i repositoryet, ikkje i ei undermappe. Du kan la vere å laste opp `firestore.rules`, sidan e-posten din står der.
3. Gå til **Settings > Pages**. Vel **Deploy from a branch**, `main` og `/ (root)`, og lagre.
4. Etter litt ligg spelet på `https://BRUKARNAMN.github.io/romjulsfantasy/`.

## 4. Godkjenn adressa
I Firebase: **Authentication > Settings > Authorized domains > Add domain**. Legg til `BRUKARNAMN.github.io`.

## 5. Test før du deler lenka
1. Lag konto med e-posten du skreiv i `firestore.rules`. Stadfest e-posten, og sjekk søppelposten om han ikkje kjem.
2. Du skal no sjå fana **Arrangør**. Trykk **Test** der. Du skal få opp «Kontakt med Lichess» og ei liste over sendingane. Test på nytt om morgonen 26. og 29. desember, i tilfelle nokre sendingar blir lagde ut seint.
3. Sjå om lista har både hurtig og lyn, og alle borda. Manglar noko, lim inn lenka til ein runde i den sendinga på ei ny linje og lagre.
4. Lagre eit lag. Lag gjerne ein konto til og sjå at begge står i hovudligaen.

## Under VM
- Poeng og plasseringsbonus kjem av seg sjølv frå Lichess medan appen er open.
- Sjå innom **Arrangør** kvar kveld. Står det «Mangler parti på Lichess», samanlikn med Chess-Results og skriv inn rett sum om spelaren har fått poeng, til dømes ved friplass.
- Der står det òg om bonusen er delt ut, eller kva appen ventar på. Blir plasseringane feil, skriv du dei inn sjølv og hukar av «Bruk mine plasseringer».
- Trekkjer nokon seg, hukar du av «Trukket».

## Installere på telefonen
Opne lenka på telefonen og trykk **Last ned appen** øvst på sida. På iPhone viser appen kva du skal trykkje på. Opnar du lenka inne i Messenger eller Instagram, må du kopiere ho over i Safari eller Chrome.
