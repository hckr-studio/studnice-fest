{# Ceny, termíny a odkazy se doplňují z src/data/global.mjs – v textu je nepřepisovat. #}
### Podrobněji ke vstupenkám

- Vstupenky jsou stále dostupné v [předprodeji]({{ tickets.url }}) za {% for tk in tickets.current %}{{ formatNumber(tk.price) }} Kč {{ tk.days }}-denní{% if not loop.last %} a {% endif %}{% endfor %}.
- Na místě vstupenky budou (pokud se nevyprodají předem) za {% for tk in tickets.onsite %}{{ formatNumber(tk.price) }} Kč {% if tk.days > 1 %}({{ tk.days }}-denní){% else %}na jeden den{% endif %}{% if not loop.last %} a {% endif %}{% endfor %}. Nyní je prodáno cca 90 % celofestivalových vstupenek a do vyprodání budou dostupné v síti NFCtron.
- Nedoporučujeme kupovat vstupenky mimo oficiální předprodej (na vstupenku se stejným kódem bude vpuštěn pouze návštěvník, který ji
  předloží jako první). Případně doporučujeme využít oficiální [NFCtron Tickets Market]({{ practical.marketUrl }})
- Vstup zdarma pro děti do {{ practical.freeEntryHeight }} cm, ZTP a obyvatele Studnic u Hlinska (po předložení platného OP).

### Extra čtvrteční večírek
- Na čtvrteční večírek můžete přijít s jakoukoliv platnou vstupenkou na letošní Studnici (celofestivalová/jednodenní).
- Samostatné vstupenky jen na čtvrtek neprodáváme - extra čtvrteční večírek je hlavně oslava 20. Studnice jako poděkování dobrovolníkům a fanouškům našeho festivalu.
- Parkování platí na celé 3 dny.
- Vstupné na čtvrteční warm-up bude dobrovolné a pokud se vám tenhle narozeninový bonus líbí, budeme moc rádi, když nám na místě přispějete libovolnou částkou.

### Doprava

- Festival se koná v areálu [Cihelka]({{ practical.venueMapUrl }}) u Hlinska v Čechách.
- Pokud pojedete autem, jeďte z Hlinska směrem na Kameničky.
- Pokud pojedete vlakem, tak cílovou stanici.
  volte [Hlinsko v Čechách](https://jizdnirady.idnes.cz/vlaky/spojeni/?f=&t=Hlinsko+v+%c4%8cech%c3%a1ch&fc=1&tc=100003&submit=false)
- Z vlakového nádraží jsou to necelé 3 km, vyhněte se hlavní silnici 343 mimo Hlinsko a vezměte to přes Rataje.
- GPS souřadnice: {{ practical.gps.dms | safe }} ({{ practical.gps.lat }}, {{ practical.gps.lng }})

### Parkování a stanování

- Parkování i stanování je tradičně na louce nad areálem - cesta bude značena.
- Louka bude rozdělena na čtyři části - spodní část bude vyhrazena čistě pro stany, nad ní sekce vyhrazená pro karavany s elektřinou, střední část bude sloužit jako
  parkoviště a horní část pro spaní v autě, dodávky apod.
- Louka bude posekaná, ale samozřejmě raději přibalte dle počasí holiny a repelent.
- Louku rozděluje neposekaný pruh pro chráněného modráska - respektujte prosím jeho bydliště. 
- Na louku dojedete po lesní cestě, na které se budete míjet s pěšími. Prosíme tedy o velmi opatrnou jízdu a respekt k
  ostatním návštěvníkům.
- Parkování na místě bude organizováno pořadateli, dbejte prosím jejich instrukcí a doporučení.
- Přímo u areálu je parkování zakázáno (bude sloužit pouze pro kapely, stánkaře a pořadatele).
- Stanování je zdarma, parkování za {{ practical.parking.presale }} Kč v [předprodeji]({{ tickets.url }}), {{ practical.parking.onsite }} Kč na místě (platba v hotovosti) - dostanete samolepku na sklo.
- Nově jsme domluvili možnost sprch v rámci [fotbalového hřiště v Hlinsku](https://mapy.com/s/barufasalu) což je něco málo přes 2 km - přesné info, mapu a podmínky ještě upřesníme. Předběžně budou pro nás sprchy dostupné v pátek 10–13h a v sobotu 13–15h (po skončení fotbalového zápasu).

### Platby v rámci areálu

Letošní Studnice bude typicky “cashless” se systémem NFCtron. A kredit si můžete samozřejmě [dobít předem]({{ practical.passUrl }}), pokud jste tak už neudělali. Všechny transakce vč. náramku jsou zcela zdarma! Nově bude i možnost si dobít náramek v aplikaci NFCtron platební kartou a nemusíte tak vůbec na dobíjecí místo. 

#### Jak to typicky probíhá?

- Na vstupu po předložení/zakoupení vstupenky od nás obdržíte náramek s čipem. Ten bude jednak sloužit pro vstup do
  areálu.
  a také pro veškeré platby v rámci areálu Studnice Festu.
- Následně si na čip dobijete kredit na dobíjecím místě - zaplatit můžete hotově nebo platební kartou.
- Kredit si také můžete dobít už dopředu online. Na označeném dobíjecím místě stačí ukázat QR kód s
  dobitím, který naleznete ve svém účtu NFCtron. Dále je možnost si dobít čip přímo v aplikaci NFCtron a následně nebudete muset vůbec na dobíjecí místo.
- Poté už stačí vyrazit na pivo či hamburger. Místo hledání hotovosti stačí přiložit čip ke čtečce na prodejním místě.
  Na displeji čtečky uvidíte strženou částku a zbývající zůstatek.
- Pokud vám po skončení akce na čipu zůstane kredit, jednoduše si ho můžete na pár kliknutí zaslat na účet. Pokud si ho nevyberte, tak skončí u nás u pořadatelů a využijeme ho na zvelebování dalších ročníků :)

#### Na co je třeba ještě myslet?

Placení náramky bude probíhat pouze uvnitř areálu, takže pro zakoupení vstupenky na místě nebo zaplacení parkovného (pokud si ho nekopíte v předprodeji)
budete potřebovat stále hotovost!

### Vstup do areálu

- Areál bude otevřen: {% for h in practical.gateHours %}{{ t.info.weekdays[h.weekday] }} {{ h.from }}–{{ h.to }}{% if not loop.last %}, {% endif %}{% endfor %}.
- Zákaz vnášení skla, zbraní a dalších nebezpečných předmětů.
- Zákaz vnášení hořlavin, pyrotechnických předmětů či otevřeného ohně.
- Zákaz vstupu se psy.
- Zákaz vnášení vlastních alkoholických nápojů.
- Podezřelé předměty nebo batohy mohou být zkontrolovány pořadateli u vstupu.

### Jídlo a pití

- Můžete se těšit na pestrou nabídku jídla - burgery, trhané maso, tortilly, langoše, palačinky, klobásy
  nebo guláš. V nabídce budou i vegetariánská/veganská jídla.
- Kvalitní káva tradičně v podání Cafe Biograf.
- Točit se bude Chotěboř 11 NA.EX z nedalekého pivovaru a opět bude navíc Amercian Pale Ale z pivovaru Clock.
- Mimo jiné bude dostupné i točené nealko pivo (ochucené i neochucené) a těšit se můžete také na cider a nealko Krystuse od Clocka.
- Standardem je již Lesní bar s kvalitními drinky (i nealko), prémiovými rumy, giny a whisky.
- Snídaně - tradičně se můžete těšit na snídaně, které budou k dispozici v areálu v pátek a sobotu ráno od {{ practical.breakfast.from }} do {{ practical.breakfast.to }}
  hodin. Budete si moct dát english breakfast, palačinky, polévku, párečky či koláče a vše zapít výbornou kávou z Café
  Biograf. Neváhejte tedy nastartovat sobotu pořádnou snídaní!
- Kelímky budou vratné NickNack s klipem a zálohované {{ practical.cupDeposit }} Kč
- V areálu nebudou dostupné cigarety.
- Platby v areálu budou probíhat v rámci bezkontaktního systému NFCtron viz platby v areálu.
  
### Počasí a koupání

- Jedete (skoro) na Vysočinu, navíc areál je (ještě pořád) v lese - počítejte s teplotou něco nižší než ve
  městě.
- Doporučujeme repelent proti komárům a klíšťatům.
- V případě přeháněk nebo deště můžeme nabídnout částečně kryté hlediště, prostor před barem i část sezení, takže na
  festivalovém komfortu to ubere minimálně.
- Jako refresh po pátečním programu doporučujeme sobotní dopolední koupačku
  v [lomu před obcí Srní](https://mapy.cz/s/2Uq3I) (cca 5km od Cihelky,
  GPS: N 49°46.65878', E 15°52.87417', [trasa zde](https://mapy.cz/s/2Uq1U)) – před vlakovým nádražím Hlinsko odbočte
  vlevo, poté vpravo (silnice
  směr Včelákov, Miřetice). Platí se zde sice vstupné, na oplátku je zde nově vybudované zázemí. Dále je v Hlinsku
  [přírodní koupací biotop](https://www.sportovistehlinsko.cz/sportoviste/koupaci-biotop/) (očekávejte frontu na
  vstupu). Po 11 zpět na Cihelce!
### Stage Na vyhlídce, dětský stan a doprovodný program

- Opět se můžete těšit na alternativní pódium "Na vyhlídce". Interpreti nám z tohoto místa zpříjemní "pauzy" na hlavním
  pódiu.
- V rohu naproti hlavnímu podiu bude chill-out zóna, kde si budete moct užít blízkost lesa a u toho pozorovat z dálky kapely.
- Obdobně jako v předchozích letech mohou naši nejmenší návštěvníci využít dětský stan jako dočasný úkryt před
  festivalovým rejem. V sobotu odpoledne se nejmenší mohou těšit na divadelní vystoupení TýBrďo divadlo! Stan bude klasicky za
  hlavním pódiem.
