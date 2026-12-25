# Just Hugging

[Homepage](https://jh-ustc.github.io/) · [Magnetic field simulation](https://jh-ustc.github.io/coil/)

This is the English-language personal site of [JH-ustc](https://github.com/JH-ustc). It features research on AI agent permissions, software projects including [Sydaris](https://github.com/USTC-Student-TableTennisAssociation/association-management), and coursework in electromagnetism.

## Preview

Open `index.html` in a browser. The site uses static files and requires no build step. Styles, illustrations, fonts and simulation code are available offline. The linked repositories, paper and data table require a network connection.

## Structure

- `index.html` contains the profile, interests, news and project summaries. Research, software and coursework appear in separate lists. Expandable notes use native HTML details elements.
- `cv.html` is the printable CV. Use the print button to save a PDF. The contact address appears here and in the homepage sidebar.
- `blog.html` contains research notes. The notes and CV share the styles in `assets/css/pages.css`.
- `assets/css/home.css` contains the layout, typography, mobile and dark theme adjustments.
- `assets/img/` contains the avatar and project illustrations.
- `coil/index.html`, `coil/coil.css` and `coil/coil.js` implement the interactive simulation.
- The two `en.html` files keep older links working. They forward query parameters and fragments to the English pages.

GitHub Pages deploys the root of the main branch. Keep `.nojekyll` at the root.

## Credits

The site adapts [Minimal Light](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80/html_source_file). The simulation uses the numerical method from [helmholtz-coil-spacing](https://github.com/JH-ustc/helmholtz-coil-spacing/tree/main/demo). The typeface is Crimson Pro and the GitHub icon is from Octicons. Their respective license files are in [licenses](licenses/).
