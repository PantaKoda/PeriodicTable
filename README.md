# Periodic Table

An interactive periodic table in a colorful neo-brutalist style. Built with Astro and TypeScript, with all 118 elements bundled locally for fast and reliable access.

The interface is available in English, Swedish, and Greek. A visitor's language choice is stored locally in their browser. Selecting **More details** opens a responsive panel with each element's natural occurrence, whether it occurs in native/free form, biological role, practical uses, and supporting source links.

Hovering or focusing an element previews it in the inspector. Clicking an element locks that selection so later pointer movement cannot replace it; clicking a different element moves the lock.

On phones and tablets, the whole table fits the screen width. Tap a symbol to inspect it, then use the arrows to step through the matching elements. **List view** offers larger tap targets and opens an element’s details directly. Searching switches to the list until you clear the search. The sliders button opens the filters for the current color mode.

The compact inspector draws electron shells from the stored electron configuration, including predicted configurations where indicated in the physical properties. The diagram shows electron counts per shell, with spacing chosen for readability.

**Cosmic origins** keeps the color key visible on small screens. Tap a label to filter the table or an element to see all its modeled contributions. The information button explains the selected source. The shares are approximate estimates for the solar system. The neutron star category also includes a possible contribution from rare magnetic supernovae.

**Discovery & history** in More details gives each element a short story in all three languages and links to the sources. Dates can refer to first observations, isolation or confirmation. Ranges cover discoveries that unfolded in stages. For elements known in antiquity the stories describe early uses or later scientific milestones.

## Explore

The compass opens four more views of the same searchable table.

- **Temperature** shows the phases at 1 atm from 0 to 6500 K. Drag the slider, enter an exact value, or use the arrow keys for 1 K steps (Shift for 100 K). The model uses tabulated transitions, including sublimation and helium’s low-pressure behavior. At a transition it displays the hotter phase. It omits plasma, mixed phases and pressure changes. Gray indicates missing measurements.
- **Abundance** compares approximate mass fractions in the [universe](https://periodictable.com/Properties/A/UniverseAbundance.html), [crust](https://periodictable.com/Properties/A/CrustAbundance.html), [seawater](https://periodictable.com/Properties/A/OceanAbundance.html) and [human body](https://periodictable.com/Properties/A/HumanAbundance.html). Rounded estimates may sum to slightly more or less than 100%. A missing estimate does not establish absence.
- **Everyday objects** highlights selected components of a smartphone, car, rose gold ring and rechargeable battery. Tap an element to find its role in the product. Actual compositions vary.
- **Name origins** groups English element names by one representative root. See each element’s Royal Society of Chemistry link for its naming story.

Explore also offers three-way comparison, a five-round quiz, a daily element, records, and a photo gallery. Each quiz round starts at five points. Each extra clue costs one point. More details links directly to the selected element’s atom model, comparison and available photos and decay paths.

Drag the **3D atom** or use arrow keys to rotate it. Shells represent electron counts, with illustrative spacing and orientation. The orbital examples plot the magnitude of real spherical harmonics with opposite signs in different colors. These are angular shapes, independent of the selected atom’s actual orbital occupancy.

**Radioactive decay** follows one randomly timed atom along a selected common path. Playback rescales time at each step. The branches and half-lives come from [Kondev et al., NUBASE2020](https://doi.org/10.1088/1674-1137/abddae). The player omits alternative branches and short-lived excited states except for Pa-234m.

### Photographs

The locally hosted gallery uses resized WebP copies. The photographer or contributing institution, original file page and license for each sample appear in the gallery and in [samples.ts](src/data/samples.ts). The individual images retain their listed licenses, including the same license for resized CC BY-SA images. The [Periodic Table JSON project](https://github.com/Bowserinator/Periodic-Table-JSON) helped locate source images on Wikimedia Commons and Images of Chemical Elements. The daily feature rotates through elements with available photographs according to the visitor’s local calendar.

## Numerica

Open **Explore → Numerica** or visit `/numerica/`. It runs locally in the browser and shares the table’s English, Swedish and Greek preference. Search the 100 experiments and the two biology guides, or filter by human biology, computational math, probability, statistics, physics, numerical methods, chaos and complexity, or the 18 distributions in the atlas.

**Cells & molecules** at `/numerica/#cells` explores 54 entries in eight illustrated topics. Tap a number, a drawing or a name to find out what a part is made of, what it does and how it relates to other parts. Use **123** to hide or restore the markers. Start at `/numerica/#cells?part=body` for the path from an arm to a muscle fiber, or `/numerica/#cells?part=mrna` for messenger RNA. **DNA → protein** animates six stages from transcription to an example of proteins moving a muscle. Pause or drag the timeline to examine a stage. The quiz asks one question per topic. Illustrations are schematic, with independent scales and a teaching clock. Each topic includes a reference.

**Muscles in motion** at `/numerica/#muscles` pairs an articulated 3D figure with 71 movements and 103 selectable muscles or muscle sections. Drag horizontally or use the arrow keys to rotate the figure. Tap a muscle or find one by region, name or action. Switch sides, zoom, isolate a deep muscle and use the playback slider to compare the pose with the start. In the two-joint comparisons, adjust the final angles independently. For example, try `/numerica/#muscles?move=hamstrings&angles=70,0&pose=100` and increase the knee bend.

Choose **Back** to see play buttons for the upper back, lats and lower back. The **Back muscles** group in the movement menu has 12 demonstrations. Try `/numerica/#muscles?move=pinch` to watch the shoulder blades draw together or `/numerica/#muscles?move=back-side` to compare the two sides of the lower back. Tap a back muscle that stays still during the current movement to get a matching example.

Gold and blue indicate relative shortening and lengthening from the starting pose. The percentage is movement progress. The atlas combines the directions of joint movements with simplified muscle actions. Its attachment sites, proportions and changes in shape are illustrative. It does not measure muscle activation, force, strain or safe exercise limits. The atlas links to the relevant OpenStax anatomy chapters.

**Human biology** at `/numerica/#biology` features 12 animated experiments. Follow blood through the heart, compare breathing patterns, explore blood flow and oxygen binding, trace nerve impulses and the knee reflex, focus the eye, locate sounds in the cochlea, move a load on the forearm, or investigate kidney filtration, heat balance and sleep. Each lab includes a reference and an explanation of the model. The drawings are schematic, timing is scaled and the example values have no individual clinical interpretation.

- Try `/numerica/#orbits` to compare four solvers on the same orbit. Change the step size and switch between energy, angular momentum, position error and time. Timings reflect browser timer precision and device load.
- In `/numerica/#diffusion`, change the view to compare particle paths, observed frequencies, the heat kernel and a finite difference grid at the same step. In `/numerica/#regression`, drag an observation to see its effect on a line of best fit.
- The player can pause, step forward, change speed or replay a trial. Measurements track recent frames. The notebook includes equations, locally loaded TypeScript source and a prediction quiz. Motion starts paused when the browser requests reduced motion.
- **Copy link** saves the parameters, pseudorandom seed and step. Freehand changes on the canvas are local to the current run. **New sample** changes the seed. Lengthy simulations may take several frames to reach a distant step.

These are educational models. Physics examples use simplified geometries and scaled units, including a two-dimensional lattice for flow and a one-dimensional Burgers model for turbulence. The atlas uses finite plot windows and numerical integration for some continuous CDFs. Paired distributions show the first variable in their marginal plots and summary statistics.

The model modules in [src/numerica](src/numerica) define the initial parameters, equations, simulation steps and canvas drawings. [Tests](tests/numerica.test.mjs) cover the catalog, seeded playback and selected reference calculations.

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
npm test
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
