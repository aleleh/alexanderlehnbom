# Résumé source

`resume.html` is the source for `public/resume.pdf`. It uses the Carlito font (install `fonts-crosextra-carlito`).

To rebuild the PDF after editing the HTML:

```sh
node docs/resume/build-pdf.js "$PWD/docs/resume/resume.html" "$PWD/public/resume.pdf"
```

Keep it in step with `src/profile.js`, and check it still fits on one page.
