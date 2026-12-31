# SPT.Vortex Reloaded

Install SPT mods by dropping the archive into Vortex instead of unzipping it into the right folder by hand.

This is an extension for Vortex, the mod manager. It installs into Vortex, not into SPT.

The extension is whereismysockat's work. This repository carries it to SPT 4.1.2; the only thing changed is the Linux launch script, described below.

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/H5P82DEXYH)

## What it does

Adds Escape From Tarkov: SPT to Vortex's game list. Vortex finds your install by looking for `EscapeFromTarkov.exe`, then treats the SPT folder itself as the destination, so a mod archive laid out with `BepInEx/plugins/` or `user/mods/` inside it lands exactly where it belongs. From there you get the normal Vortex handling — enable, disable, remove, and see what you actually have installed.

It also wires up the launch button. When Vortex sets the game up it drops its start scripts into your game folder and makes sure a BepInEx folder exists. Windows and Linux are both covered.

On Linux, SPT 4.1 moved the server binary and that broke the launch button. The Linux script now checks the new location and falls back to the old one.

## Getting started

In Vortex, open the Extensions page and drag the archive into the drop area, then restart Vortex when it asks. If you would rather do it by hand, extract it into Vortex's own extensions folder at `%APPDATA%/Vortex/plugins/`.

Then go to Games, find Escape From Tarkov: SPT, and manage it. Point it at the folder containing `EscapeFromTarkov.exe` if it does not find that on its own.

Vortex's BepInEx extension is required, since that is what understands BepInEx-style mods. If you do not already have it, Vortex will say so and offer to fetch it.

There is nothing to configure. No settings, no config file.

## Credit

Escape From Tarkov SPT Vortex Extension is by whereismysockat — their design, their code. This repository exists only to keep it working on current SPT.

Released under the MIT licence, as the original was.
