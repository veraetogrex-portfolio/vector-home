# VECTOR Home — My Stuff: Search, Receipt, Warranty & Service card

**Watch one search pull up a lens receipt and warranty.**

![VECTOR Home — My Stuff: Search, Receipt, Warranty & Service card preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/inventory](https://veraetogrex-portfolio.github.io/vector-home/inventory/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/inventory/mockup/vector-home-inventory.html)

A home inventory app for the things you own, with their receipts and warranty cards: search finds an item by name or model, the item page opens its store receipt with the line marked and the warranty card whose date the item's own warranty row picks up, and Build service card puts the photo, model and serial, receipt, warranty card and the date onto one PDF sheet. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- My Stuff opens on Alex Reed's Maple St apartment, Mon, Dec 21 · 7:40 PM: 24 items, six of them in the grid with their photos, the latest documents and the recently opened items on the right.
- Type `85 mm` in the search (a name or a model, any case — `norvik` works too): from four characters the other cards step back and the lens photo flies into one result row with its Receipt, Warranty until Sep 17, 2027 and where it is kept. Clear the field and the grid comes back.
- Click Open (or press Enter on the row): the 85 mm Lens page — bought September 17, 2025 at North Frame for $549.90, serial ••418, the warranty row and its documents.
- Click Receipt: the North Frame receipt opens in Preview with the $549.90 lens line marked.
- Hover or click Warranty card: Valid until September 17, 2027 on the card itself, and a moment later the item's Warranty row lights up with the same date, 8 mo 27 days left.
- Click Build service card: the photo, model and serial, receipt, warranty card and the date land on the PDF sheet one by one, ready to Download PDF or Send to service.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `inventory/index.html`, or copy the three files from `inventory/` into your project.

## License

MIT
