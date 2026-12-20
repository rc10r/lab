# Spec — Activities engine and assumed state

PRD: [activities.md](../prd/activities.md). Code: `ACTS`, `State`, `startActivity()`, `allOff()`, `navKey()` in
`src/main.ino`.

## Activity table

`Activity {name, cat, mode, icon, tv, sw, hdmiIn, ampIn, dvd, atv, nav}`:

- `name`: HomeKit name, UTF-8 ("Musique Câbles"). Avoid "Apple TV" (Siri).
- `cat`: index in `CATS` (Musique, Film, Jeu). `mode`: ASCII screen label of the source ("Cables").
- `tv`, `sw`: TV / HDMI switch needed. `hdmiIn`: switch input, 0-based.
- `ampIn`: pointer to the amp input code. `dvd`, `atv`: source devices that must be on.
- `nav`: where routed keys go (`NAV_NONE`, `NAV_TV`, `NAV_DVD`, `NAV_ATV`).

Adding an activity: add a row to `ACTS` (up to 3 per category: the category screen shows 3 tiles + Retour),
bump `State.version` only if saved indexes become invalid. HomeKit picks it up as a new input and switch; the
web config too. Re-pairing may be needed after a big accessory change (see [homekit.md](./homekit.md)).

## Assumed state

`State {version, tv, amp, dvd, atv, hdmi, act, lastAct, unused, dvdPlaying}`, persisted with `Preferences`
(namespace `remote`, key `st`).

- `act`: running activity, -1 = all off. `lastAct`: used when Home turns the tile on without an input
  (default `DEFAULT_ACT` = 2, Film DVD).
- `dvdPlaying`: the LG has separate Play and Pause codes; the routed Play key alternates between them.
- `saveState()` writes only when `st` changed (arrows and volume don't write flash).
- `loadState()` ignores a saved blob whose `version` differs. **Bumping `version` resets every device to "off"**,
  which then needs the Fix flow. `unused` is the old HDMI code-set byte, kept so the layout stayed valid without a bump.

## `startActivity(i)`

1. Power on what's needed:
   - TV toggle if `a.tv` and assumed off (wait `T_TV_ON`).
   - `AMP_ON` always (wait `T_AMP_ON` only if the amp was off).
   - HDMI switch toggle if `a.sw` and assumed off (wait `T_SW_ON`).
   - BD toggle if `a.dvd` and assumed off (wait `T_DVD_ON`).
   - `ATV_ON` always if `a.atv`.
2. Inputs, always re-sent: the amp input, then the switch input if `a.sw`.
3. Power off what isn't needed: TV / switch / BD toggles if assumed on; `ATV_OFF` always if `!a.atv`.
4. `act = lastAct = i`, `dvdPlaying = false`, save, `hkDirty = screenDirty = true`.

Switching between activities therefore never power-cycles a device that stays on.

## `allOff()`

Toggles for the TV, BD and switch if assumed on; `AMP_OFF` and `ATV_OFF` always. Everything assumed off, `act = -1`.

## Routed keys (`navKey`)

`Key {UP, DOWN, LEFT, RIGHT, OK, BACK, PLAY, INFO, MENU}` → `NAV_CODES[nav][key]`:

| Key | TV | BD player | Apple TV |
|---|---|---|---|
| arrows, OK | RC5X arrows / OK | arrows / OK | arrows / OK |
| Back | `TV_BACK` | `DVD_BACK` ("Exit") | `ATV_BACK` (Menu) |
| Play | — | Play ↔ Pause (alternates) | `ATV_PLAY` |
| Info | `TV_INFO` | `DVD_INFO` | — |
| Menu | `TV_MENU` | `DVD_MENU` (disc menu) | `ATV_HOME` ("TV" button) |

Musique Câbles has `NAV_NONE`: routed keys send nothing. Volume and mute bypass routing and always go to the amp.

## Single-device commands

`runCmd()` (keyboard Appareils menu, web `/api/cmd`) sends one command and updates the state it implies
(`E_T_PWR` flips a toggle device, `E_AMP_ON` sets `amp`…). `setPower(d, on)` (web) takes a target: toggle devices
get a code only when the remembered state differs. Neither changes `st.act`.
