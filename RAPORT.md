## Eroarea 1

- Pași de reproducere și date folosite: deschid aplicația și apăs „Ghid” în meniu.
- Rezultat observat: apare „Pagină inexistentă” (adresa /ajutor).
- Rezultat așteptat: se deschide ghidul la /ghid.
- Fișier, componentă și cauză: src/App.jsx, App. NavLink ducea la /ajutor, dar ruta este /ghid.
- Modificare efectuată: am schimbat to="/ajutor" în to="/ghid".
- Retestare și rezultat: „Ghid” deschide /ghid cu titlul „Ghid de utilizare”.

## Eroarea 2

- Pași de reproducere și date folosite: aleg categoria „Acte”, scriu „DOMI”, apăs „Resetează”.
- Rezultat observat: textul se șterge, dar categoria rămâne selectată.
- Rezultat așteptat: catalogul revine la starea inițială, cu 6 rezultate.
- Fișier, componentă și cauză: src/Catalog.jsx, Catalog. Funcția reset nu reseta categoria.
- Modificare efectuată: am adăugat setCategory('') în reset.
- Retestare și rezultat: după resetare apar „Toate categoriile” și „Rezultate (6)”.

## Eroarea 3

- Pași de reproducere și date folosite: deschid /servicii/domiciliu (taxa 0).
- Rezultat observat: în fișă apare „Nespecificată”, iar în catalog „Gratuit”.
- Rezultat așteptat: „Gratuit” în ambele locuri.
- Fișier, componentă și cauză: src/Details.jsx, Details. Condiția service.fee ? trata 0 ca fals.
- Modificare efectuată: verific service.fee === 0, ca în ServiceCard.
- Retestare și rezultat: fișa afișează „Gratuit”.

## Servicii favorite
- Componente create sau modificate: Favorites.jsx (nou), App.jsx, Catalog.jsx. ServiceCard este reutilizat, butonul fiind transmis prin children.
- Unde se păstrează starea și cum se actualizează: în App, cu useState (lista de id-uri). toggleFavorite adaugă sau elimină un id, iar useEffect salvează lista în localStorage.
- Teste efectuate și rezultate: am salvat 2 favorite și contorul a arătat 2. După reîncărcare au rămas. Le-am eliminat din /favorite, a apărut mesajul de listă goală, iar contorul a rămas 0 și după reîncărcare.
