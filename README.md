# A Million Coincidences — Scene Study

A static causal-map concept demo for the game's first encounter: a man accidentally spills coffee on a woman's dress. This is an invented scenario for discussion, not a simulation or a playable puzzle.

## View locally

From this directory, run `python3 -m http.server 5173`, then open `http://localhost:5173`.

No dependencies or build step. Use a local server rather than opening the HTML file directly, because the JavaScript uses ES modules. Google Fonts are optional; local fallback fonts work offline.

## Read the map

Arrows show cause and effect from left to right. Start at the desired event on the right and trace backward. Four conditions must all align: his timing, her route, an open coffee, and a small disruption. Each condition has two alternative paths; either path can satisfy it. The converging diamond means all four conditions are required, not that any one is sufficient. The 08:42 timing is a narrative assumption, not a computed schedule.

The map fills the screen with no surrounding title, instructions, or interface copy. The opening view favors readability and the final event; some branches extend below or to the left of the screen. Drag with one finger or a mouse to pan; pinch with two fingers to zoom around their midpoint, or scroll to zoom around the pointer. Lifting one finger continues panning without a jump. Focus the map and use arrow keys to pan or Home to fit the full graph. Nodes are not interactive or editable.

## Edit the sketch

`graph.js` contains event headings, descriptions, positions, lane colors, alternative causal edges, and the four required conditions. `app.js` draws the arrows and handles camera navigation. `style.css` controls presentation.

The repository/project name remains **A Thousand Coincidences**; the visualization uses **A Million Coincidences**, the title in the supplied concept.
