# Periodic Table

An interactive periodic table in a colorful neo-brutalist style. Built with Astro and TypeScript, with all 118 elements bundled locally for fast and reliable access.

The interface is available in English, Swedish, and Greek. A visitor's language choice is stored locally in their browser. Selecting **More details** opens a responsive panel with each element's natural occurrence, whether it occurs in native/free form, biological role, practical uses, and supporting source links.

Hovering or focusing an element previews it in the inspector. Clicking an element locks that selection so later pointer movement cannot replace it; clicking a different element moves the lock.

On phones and tablets, the whole table fits the screen width. Tap a symbol to inspect it, then use the arrows to step through the matching elements. **List view** offers larger tap targets and opens an element’s details directly. Searching switches to the list until you clear the search. The sliders button opens the filters for the current color mode.

The compact inspector draws electron shells from the stored electron configuration, including predicted configurations where indicated in the physical properties. The diagram shows electron counts per shell, with spacing chosen for readability.

**Cosmic origins** keeps the color key visible on small screens. Tap a label to filter the table or an element to see all its modeled contributions. The information button explains the selected source. The shares are approximate estimates for the solar system. The neutron star category also includes a possible contribution from rare magnetic supernovae.

**Discovery & history** in More details gives each element a short story in all three languages and links to the sources. Dates can refer to first observations, isolation or confirmation. Ranges cover discoveries that unfolded in stages. For elements known in antiquity the stories describe early uses or later scientific milestones.

## Local development

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Quality checks

```bash
npm run check
npm run build
```

## Docker

Build and run directly:

```bash
docker build -t periodic-table .
docker run --rm -p 4321:4321 periodic-table
```

Or use Docker Compose:

```bash
docker compose up --build
```

The production server listens on port `4321`. The image uses a multi-stage build, serves the generated static site from an unprivileged Nginx process, adds basic security and asset-cache headers, and includes a health check.

## Data notes

- Standard atomic weights follow IUPAC/CIAAW evaluations ([2021 Technical Report](https://doi.org/10.1515/pac-2019-0603) interval conventions and [2024 revisions for Zr, Gd, and Lu](https://iupac.org/standard-atomic-weights-of-three-technology-critical-elements-revised/)); numbers in brackets are the mass numbers of the longest-lived confirmed isotopes per [NUBASE2020](https://doi.org/10.1088/1674-1137/abddae).
- Physical state is shown at 20 °C and 1 atm; it is marked as unknown for elements whose bulk condensed-phase state has never been experimentally measured (At, Fr, Fm–Lr, and Rf–Og).
- Context entries distinguish natural occurrence from occurrence as a free/native element, including radiolytic traces (such as occluded F₂ in antozonite) and trace natural nuclear products (Tc, Pm, Np, Pu, Am); elements 104–118 are marked as laboratory-only, with experimental single-atom chemistry and relativistic predictions cited directly from primary papers.
- Context claims are maintained as an English semantic master with independent Swedish and Greek translations. Each field carries source identifiers and every record has a review date.
- Source links favor IUPAC/CIAAW, NUBASE2020, peer-reviewed primary research papers (via DOI), PubChem, USGS, NIH, CDC/ATSDR, and U.S. Department of Energy material, with the Royal Society of Chemistry used as a corroborating element reference.
- The app has no runtime API dependency, so the table remains available offline and in self-hosted environments.
