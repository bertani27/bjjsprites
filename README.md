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
