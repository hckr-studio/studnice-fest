{#- English text of the Good to know page. Prices, dates and links come from
    src/data/global.mjs (tickets, practical) – don't type them in here. -#}
### Tickets

- Tickets are on sale at [NFCtron]({{ tickets.url }}{{ t.ticketsQuery }}): {% for tk in tickets.current %}{{ tk.days }}-day pass for {{ formatNumber(tk.price, "en") }} CZK{% if not loop.last %}, {% endif %}{% endfor %}.
- If there are any left, tickets at the gate cost {% for tk in tickets.onsite %}{{ formatNumber(tk.price, "en") }} CZK ({{ tk.days }}-day){% if not loop.last %} and {% endif %}{% endfor %}.
- Please don't buy tickets outside the official sale – only the first person to show a ticket code gets in. To resell or buy a used ticket, use the official [NFCtron Tickets Market]({{ practical.marketUrl }}).
- Free entry for children under {{ practical.freeEntryHeight }} cm, holders of a ZTP disability card and residents of Studnice (with a valid ID).

### Getting there

- The festival takes place at the [Cihelka]({{ practical.venueMapUrl }}) grounds near Hlinsko v Čechách, in the east of the Czech Republic.
- By car: from Hlinsko, follow the road towards Kameničky.
- By train: go to {{ practical.trainStation }} station. The grounds are just under 3 km away – avoid the main road 343 and walk via Rataje.
- GPS: {{ practical.gps.dms | safe }} ({{ practical.gps.lat }}, {{ practical.gps.lng }})

### Parking and camping

- Parking and camping are on the meadow above the grounds; the way there is signposted.
- The meadow is split into areas for tents, caravans (with electricity), cars, and sleeping in cars or vans.
- You'll reach the meadow on a forest track shared with people on foot – please drive very carefully.
- Follow the instructions of the parking staff. Parking right at the grounds is reserved for bands, vendors and crew.
- Camping is free. Parking costs {{ practical.parking.presale }} CZK in [advance]({{ tickets.url }}{{ t.ticketsQuery }}) or {{ practical.parking.onsite }} CZK on site (cash only).
- Pack rubber boots and insect repellent, depending on the weather.

### Paying at the festival

The festival is cashless – everything inside the grounds is paid with an NFCtron chip wristband. Using it is completely free.

- You get the wristband at the entrance together with your ticket.
- Top it up at a top-up point (cash or card), in [advance online]({{ practical.passUrl }}), or with a card in the NFCtron app.
- Then just tap the wristband at the bar or food stand.
- Any credit left after the festival can be sent back to your bank account in a few clicks.

**Bring some cash:** tickets and parking bought on site are paid in cash, outside the cashless system.

### Entry and rules

- Opening hours: {% for h in practical.gateHours %}{{ t.info.weekdays[h.weekday] }} {{ h.from }}–{{ h.to }}{% if not loop.last %}, {% endif %}{% endfor %}.
- No glass, weapons, flammables, fireworks or open fire.
- No dogs.
- No bringing your own alcohol.
- Bags may be checked at the entrance.

### Food and drink

- Plenty of food, including vegetarian and vegan options.
- Draught beer from local breweries, non-alcoholic beer, cider, coffee and a forest bar with cocktails.
- Breakfast is served on Friday and Saturday from {{ practical.breakfast.from }} to {{ practical.breakfast.to }} am.
- Cups are reusable, with a {{ practical.cupDeposit }} CZK deposit.
- Cigarettes are not sold on site.

### Weather and swimming

- The grounds are in the woods in the Bohemian-Moravian Highlands, so expect it to be cooler than in the city, especially at night.
- Bring repellent against mosquitoes and ticks.
- If it rains, part of the audience area, the space in front of the bar and some seating are covered.
- For a morning swim, try the quarry near Srní (about 5 km away, entry fee) or the natural swimming pool in Hlinsko.

### Stages and kids tent

- Besides the main stage, there's a second stage called “Na Vyhlídce” (The Lookout) that plays between the main-stage sets.
- There's a chill-out zone at the edge of the woods opposite the main stage.
- Kids have their own tent behind the main stage, with a programme for the little ones.
