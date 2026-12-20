# Spec — HomeKit mapping

PRD: [homekit.md](../prd/homekit.md). Code: `TVService`, `AmpSpeaker`, `ActivitySwitch`, `syncHomeKit()`, `setup()` in
`src/main.ino`.

## Accessory

One non-bridged accessory, `homeSpan.begin(Category::Television, "Cardputer Remote", "CardputerIR")`:

- `AccessoryInformation` (Name "Cardputer Remote", Manufacturer M5Stack, Model Cardputer ADV).
- **Television "Salon"** (`TV_NAME`): `Active`, `ConfiguredName`, `ActiveIdentifier`, `RemoteKey`.
  - Linked **TelevisionSpeaker** (`AmpSpeaker`): `VolumeControlType` 3 (relative), `VolumeSelector`.
  - Linked **InputSource** × 7, one per activity: `ConfiguredName` (read-only), `Identifier` = index + 1,
    `IsConfigured` 1, visibility shown.
- **Switch** × 7 (`ActivitySwitch`), named after the activities.

Hostname `CardputerIR.local` (`setHostNameSuffix("")`; by default HomeSpan appends a MAC suffix).

## Behaviour

| HomeKit event | Firmware |
|---|---|
| `ActiveIdentifier` = n | `startActivity(n - 1)` |
| `Active` → 1 (no input change) | `startActivity(lastAct)` |
| `Active` → 0 | `allOff()` |
| `RemoteKey` 4–9 | Up, Down, Left, Right, OK (select), Back → `navKey` |
| `RemoteKey` 11 | Play/Pause → `navKey(K_PLAY)` |
| `RemoteKey` 15 (Info) | `navKey(K_MENU)`: Apple TV home, disc menu or TV menu |
| `VolumeSelector` 0 / 1 | `AMP_VOL_UP` / `AMP_VOL_DOWN` |
| Switch on | `startActivity(idx)` |
| Switch off | `allOff()` if it is the current activity, else nothing |

`syncHomeKit()` runs from `loop()` when `hkDirty` is set. It pushes `Active`, `ActiveIdentifier` (current or last
activity) and every switch's `On` from `st`, only where the value differs.

## Rules learned the hard way

- **Only use characteristics HomeSpan lists for a service** (`Span.h`). `SleepDiscoveryMode` on Television and
  `Mute` on TelevisionSpeaker gave database warnings, and Home showed "No response". Both removed (2026-11-22).
  Side effect: Control Center has no mute button; mute is on the Cardputer (`m`) and the phone page.
- **Input names are read-only** (`removePerms(PW)`). Otherwise Home's pairing flow replaces them with
  "Source d'entrée" placeholders. Home doesn't list inputs in `Identifier` order, so renaming them by position
  puts names on the wrong activities.
- **Never `setVal()` inside `update()`.** Set `hkDirty`; `loop()` syncs.
- **Wi-Fi power save off.** `WiFi.setSleep(false)` in the connection callback. With modem sleep on, pings lost
  ~40% at ~70 ms and Home showed "No response"; off: 0% loss, ~6 ms.
- **Names avoid "Apple TV".** "Film Apple", "Musique Apple": Siri otherwise targets the real Apple TV.

## Pairing and recovery

- The setup code is `PAIRING_CODE` in `src/secrets.h`, applied on every boot unless left as the `YourCode`
  placeholder; then set it with the serial CLI's `S <code>`, which only matters before pairing. "SRP proof verification failed" in the log means a wrong code was typed in Home.
- Changing the hostname kept the existing pairings (they are keyed by accessory ID).
- After a big accessory change (4 → 7 inputs and the rename to "Salon"), Home stopped connecting at all.
  Fix: remove the accessory in Home, `U` in the HomeSpan CLI (forget pairings), add it again.
- Checks: `dns-sd -B _hap._tcp` then `dns-sd -L "Cardputer Remote" _hap._tcp` (TXT `sf=1` = pairable, `c#` = config
  number); `ping CardputerIR.local` for Wi-Fi latency; `L 1` in the CLI for HomeSpan logging.
- After every flash or serial-port open the board reboots and needs ~25 s to rejoin Wi-Fi.

## Open checks

Tile off → All off; Control Center keys and volume; Siri / switches; Cardputer → Home sync. See [TODO](../../TODO.md).
