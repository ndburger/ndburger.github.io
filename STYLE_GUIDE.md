# Nate Burger website style guide

Paste everything below into your AI tool or hand it to a developer, along with the logo files.

---

Apply this brand to the personal website of Nate Burger, a product manager in Chicago. Restyle what exists. Do not invent new copy, pages, testimonials or statistics.

## Character

Polished, relaxed and slightly funny. The logo is a burger built from his name, and it is the only burger joke on the site. No food photos, food icons or emoji.

## Logo files

| File | Use it for |
|---|---|
| `nate-burger-initials-*.svg` | Main public logo: site header, footer, anywhere tight. 32px wide or larger. |
| `nate-burger-full-name-*.svg` | Where there is room: home page hero, business card. 72px wide or larger. |
| `nate-burger-favicon-*.svg` | Browser tab and anything under 32px wide. |
| `nate-burger-profile-picture.png` | Social profiles, 1024 x 1024. |

- On cream: use the `green` or `dark-green` file. On green or dark green: use the `cream` file.
- Keep clear space around the logo equal to the height of the top bun.
- The lettering is drawn as shapes. Use the files as they are. Never retype, stretch, rotate, recolor, outline or add a shadow.
- Header logo: link it to the home page, with alt text "Nate Burger, home".

## Colors

```css
:root {
  --green: #2D5A3D;       /* main brand color: buttons, links, large color areas */
  --dark-green: #142B1D;  /* headings, body text, dark sections */
  --cream: #F5F0E8;       /* page background, text on green */
  --sage: #DDE3D3;        /* alternate section background */
  --muted: #44604A;       /* secondary text on cream or sage */
  --muted-light: #B9CBB4; /* secondary text on dark green only */
}
```

All text and background pairs named here meet the WCAG AA contrast standard (4.5:1). Do not add other colors.

## Type

Both fonts are free on Google Fonts.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&family=Instrument+Sans:wght@400;500;600&display=swap">
```

```css
body {
  font: 400 1.0625rem/1.6 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif;
  color: var(--dark-green);
  background: var(--cream);
}
h1, h2, h3 {
  font-family: 'Gloock', Georgia, serif;
  font-weight: 400; /* Gloock has one weight. Never fake a bold. */
  line-height: 1.1;
  text-wrap: balance;
}
h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); }
h2 { font-size: clamp(1.75rem, 4vw, 2.75rem); }
h3 { font-size: 1.5rem; }
```

- Headings are in sentence case. Capitals belong to the logo.
- Use Gloock for headings only, at 24px or larger. Its thin strokes fade below that.
- Keep paragraphs under about 70 characters wide.

## Layout and components

- **Header:** cream background, initials logo about 64px wide on the left, links on the right in Instrument Sans 500.
- **Hero:** full-width green with cream text. Use either the full-name logo or a large heading, not both saying the name.
- **Sections:** cream by default, sage to separate one section from the next, dark green for the footer.
- **Primary button:** green background, cream text, 8px corners, 12px 24px padding, at least 44px tall. Hover: dark green background.
- **Secondary button:** 1.5px green border, green text, no fill. Hover: green background, cream text.
- **Text links:** green and underlined. Hover: dark green.
- **Keyboard focus:** a 2px outline, offset 2px, dark green on light backgrounds and cream on green or dark green.
- **Avoid:** gradients, heavy shadows, pure white and pure black.

## Browser tab icon

```html
<link rel="icon" type="image/svg+xml" href="/nate-burger-favicon-green.svg">
```

## Before you finish

Check the site at phone and desktop widths. Confirm that the logo files load, both fonts load, and nothing still uses Larken, Playfair Display or Trebuchet MS.
