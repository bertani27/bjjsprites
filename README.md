# bjjsprites
## What is here

`f/` holds the fight frames for the Jiu-Jitsu Match Timer widget: 2 fighters rendered in 3D for every pose, as PNG with a clear background.

- `s_<min>.png` is the staredown, `w_<min>.png` the winner pose, `r<roll>_<frame>_<min>.png` frame 00 to 39 of roll 0 to 5.
- `..._f.png` beside a frame holds the body parts that stand in front of a head; it goes on top of the heads.
- `h/` holds the back of each head.
- `<min>` is the match length (5, 6, 7, 8, 10). It sets the belt colour and the pair of gis.
- The positions come from GrappleMap by Eelis van der Weegen (public domain).
- The widget loads these files by commit, so do not rewrite history here.

## g/: frames from the ready-made fighter

`g/` holds the same frames (`s`, `w`, `r<roll>_<frame>`, each `_<min>.png`) rendered from a ready-made 3D model instead of the hand-built bodies in `f/`.

- The model is "Jiu Jitsu Fighter" from Mint's free library (https://mint.gg/free-3d-models/jiu-jitsu-fighter), CC0 1.0. It is a static mesh; a skeleton and skin weights were added here to pose it.
- The head is part of the model, so `g/` has no `_f` layers and needs nothing from `h/`.
- Both fighters are the same model. `<min>` sets the gis and the belt: 5 white and blue gi with white belts, 6 black and white with blue belts, 7 blue and black with purple belts, 8 blue and white with brown belts, 10 black and blue with black belts.

## g2/: frames with 2 different ready-made fighters

`g2/` holds the same frames as `g/`, with a different model for each fighter.

- Fighter A (the first named, the winner in `w`) is "Brazilian Jiu-jitsu Fighter Free" by Tulio Portela on Sketchfab (https://sketchfab.com/3d-models/brazilian-jiu-jitsu-fighter-free-f44cfefad45e4ea69dd780886eb0fbf5). The licence line of that page could not be read when this was written; the author's other free models there are under Creative Commons Attribution, so credit is given here. Check that page before any other use.
- Fighter B is the Mint "Jiu Jitsu Fighter" (CC0) used in `g/`.
- Both are static meshes; a skeleton and skin weights were added here to pose them. `<min>` sets gis and belt as in `g/`.

## g3/: the Sketchfab fighter on both sides

`g3/` holds the same frames with "Brazilian Jiu-jitsu Fighter Free" by Tulio Portela (see `g2/` for the link and the note on its licence) as both fighters. They differ by the colour of the gi; `<min>` sets gis and belt as in `g/`.

## g4/: 10 match-ups of gi colours

`g4/` holds the same frames (`s`, `w`, `r<roll>_<frame>`) with the Sketchfab fighter of `g3/` on both sides, in 10 match-ups. The name ends in `_<n>.png`, where `n` is the match-up, no longer the match length:

| n | fighter A | fighter B | belts |
| --- | --- | --- | --- |
| 0 | white | blue | white |
| 1 | black | white | blue |
| 2 | blue | black | purple |
| 3 | grey | navy | brown |
| 4 | black | blue | black |
| 5 | white | black | black |
| 6 | green | white | purple |
| 7 | pink | black | blue |
| 8 | navy | red | brown |
| 9 | red | grey | white |

The gi and belt colours are painted into the model's texture; skin, tattoos and patches stay as the author made them.

## w/: screen patterns

`w/asanoha.png` and `w/seigaiha.png` are the two folding-screen patterns of the widget (hemp leaf and sea waves) as line pictures on a clear ground, 1200 px wide. They were drawn by this project's own code; the widget lays them over a wall in the dojo's colour.
