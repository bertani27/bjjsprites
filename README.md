# bjjsprites
## What is here

`f/` holds the fight frames for the Jiu-Jitsu Match Timer widget: 2 fighters rendered in 3D for every pose, as PNG with a clear background.

- `s_<min>.png` is the staredown, `w_<min>.png` the winner pose, `r<roll>_<frame>_<min>.png` frame 00 to 39 of roll 0 to 5.
- `..._f.png` beside a frame holds the body parts that stand in front of a head; it goes on top of the heads.
- `h/` holds the back of each head.
- `<min>` is the match length (5, 6, 7, 8, 10). It sets the belt colour and the pair of gis.
- The positions come from GrappleMap by Eelis van der Weegen (public domain).
- The widget loads these files by commit, so do not rewrite history here.
