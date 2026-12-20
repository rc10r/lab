# IR codes

Every code the firmware sends, as defined in [`src/codes.h`](../src/codes.h) (the source of truth — update both
together). Bytes follow the Flipper-IRDB `.ir` format: `address` = byte 1 + byte 2, `command` = byte 1 + byte 2.
For NEC the second bytes are implied (inverse of the first); for NECext they are sent as written.

Status: **OK** = verified on the real device · **untested** = added, not tried yet · **unconfirmed** = kept for later, had no effect when tried. Verified 2026-11-22 unless noted.

## TV — Philips 37PFL7662D/12

Source: IRDB `TVs/Philips/Philips_32PFL7962D12.ir` (sibling model).

| Function | Constant | Protocol | Address | Command | Status |
|---|---|---|---|---|---|
| Power (toggle) | `TV_POWER` | RC5 | `00 00` | `0C 00` | OK |
| Up | `TV_UP` | RC5X | `00 00` | `10 00` | OK |
| Down | `TV_DOWN` | RC5X | `00 00` | `11 00` | OK |
| Left | `TV_LEFT` | RC5X | `00 00` | `15 00` | OK |
| Right | `TV_RIGHT` | RC5X | `00 00` | `16 00` | OK |
| OK | `TV_OK` | RC5X | `00 00` | `17 00` | OK |
| Back | `TV_BACK` | RC5 | `00 00` | `22 00` | OK |
| Menu | `TV_MENU` | RC5X | `00 00` | `12 00` | OK |
| Info | `TV_INFO` | RC5 | `00 00` | `0F 00` | OK |
| Volume + | `TV_VOL_UP` | RC5 | `00 00` | `10 00` | OK |
| Volume - | `TV_VOL_DOWN` | RC5 | `00 00` | `11 00` | OK |
| Mute | `TV_MUTE` | RC5 | `00 00` | `0D 00` | OK |
| Prog + | `TV_CH_UP` | RC5 | `00 00` | `20 00` | OK |
| Prog - | `TV_CH_DOWN` | RC5 | `00 00` | `21 00` | OK |

## Amplifier — Harman Kardon AVR-145

Source: IRDB `Harman_Kardon_AVR130.ir` + `_Converted_/CSV/H/Harman_Kardon/Receiver/128_112.ir` (main) / `130_114.ir` (Sound, address 82 72).

| Function | Constant | Protocol | Address | Command | Status | Comment |
|---|---|---|---|---|---|---|
| Power on | `AMP_ON` | NECext | `80 70` | `C0 3F` | OK | |
| Power off | `AMP_OFF` | NECext | `80 70` | `9F 60` | OK | |
| Input Video 1 (Raspberry Pi, analog) | `AMP_VIDEO1` | NECext | `80 70` | `CA 35` | OK | |
| Input Video 2 (free cable, analog) | `AMP_VIDEO2` | NECext | `80 70` | `CB 34` | OK | |
| Input Video 3 (Apple TV, optical 2) | `AMP_VIDEO3` | NECext | `80 70` | `CE 31` | OK | |
| Input DVD (Blu-ray, optical 1) | `AMP_DVD` | NECext | `80 70` | `D0 2F` | OK | |
| Volume + | `AMP_VOL_UP` | NECext | `80 70` | `C7 38` | OK | |
| Volume - | `AMP_VOL_DOWN` | NECext | `80 70` | `C8 37` | OK | |
| Mute | `AMP_MUTE` | NECext | `80 70` | `C1 3E` | OK | |
| Surround: Dolby | `AMP_DOLBY` | NECext | `82 72` | `50 AF` | OK | |
| Surround: DTS Neo:6 | `AMP_DTS_NEO6` | NECext | `82 72` | `A1 5E` | OK | |
| Surround: Logic 7 | `AMP_LOGIC7` | NECext | `82 72` | `A2 5D` | OK | |
| Surround: Stereo | `AMP_STEREO` | NECext | `82 72` | `9B 64` | OK | |
| Digital input select | `AMP_DIGITAL` | NECext | `82 72` | `54 AB` | OK | |
| Surround: DTS | `AMP_DTS` | NECext | `82 72` | `A0 5F` | unconfirmed | No effect when tested; may only apply with a DTS source playing. Not in the menu. |
| Night mode | `AMP_NIGHT` | NECext | `82 72` | `96 69` | unconfirmed | No effect when tested; may only apply with a Dolby Digital source playing. Not in the menu. |

## Blu-ray — LG (remote AKB72975301)

Source: IRDB `Blu-Ray/LG/LG_BD690.ir`.

| Function | Constant | Protocol | Address | Command | Status |
|---|---|---|---|---|---|
| Power (toggle) | `DVD_POWER` | Samsung32 | `2D 00` | `30 00` | OK |
| Play | `DVD_PLAY` | Samsung32 | `2D 00` | `31 00` | OK |
| Pause | `DVD_PAUSE` | Samsung32 | `2D 00` | `38 00` | OK |
| Stop | `DVD_STOP` | Samsung32 | `2D 00` | `39 00` | OK |
| Eject | `DVD_EJECT` | Samsung32 | `2D 00` | `36 00` | OK |
| Up | `DVD_UP` | Samsung32 | `2D 00` | `47 00` | OK |
| Down | `DVD_DOWN` | Samsung32 | `2D 00` | `48 00` | OK |
| Left | `DVD_LEFT` | Samsung32 | `2D 00` | `59 00` | OK |
| Right | `DVD_RIGHT` | Samsung32 | `2D 00` | `5A 00` | OK |
| OK | `DVD_OK` | Samsung32 | `2D 00` | `58 00` | OK |
| Back (remote key "Exit") | `DVD_BACK` | Samsung32 | `2D 00` | `45 00` | OK |
| Disc menu | `DVD_MENU` | Samsung32 | `2D 00` | `4B 00` | OK |
| Info | `DVD_INFO` | Samsung32 | `2D 00` | `3A 00` | OK |

## Apple TV (4K Gen 2 codes)

Source: IRDB `Streaming_Devices/Apple/Apple_TV_4K_Gen2.ir`.

| Function | Constant | Protocol | Address | Command | Status |
|---|---|---|---|---|---|
| Wake / on | `ATV_ON` | NECext | `E5 87` | `2C FE` | OK |
| Sleep / off | `ATV_OFF` | NECext | `E5 87` | `2A FE` | OK |
| Up | `ATV_UP` | NECext | `EE 87` | `0A 8C` | OK |
| Down | `ATV_DOWN` | NECext | `EE 87` | `0C 8C` | OK |
| Left | `ATV_LEFT` | NECext | `EE 87` | `09 8C` | OK |
| Right | `ATV_RIGHT` | NECext | `EE 87` | `06 8C` | OK |
| OK | `ATV_OK` | NECext | `EE 87` | `5C 8C` | OK |
| Back / Menu | `ATV_BACK` | NECext | `EE 87` | `03 8C` | OK |
| Play / Pause | `ATV_PLAY` | NECext | `EE 87` | `5F 8C` | OK |
| Home ("TV" button) | `ATV_HOME` | NECext | `E5 87` | `40 FE` | OK |

## HDMI switch — AVIDGRAM 4×1

Source: Read from the switch's own remote (USB MCE receiver + `learn-ir-codes-with-harmony/mce_learn.py`).

| Function | Constant | Protocol | Address | Command | Status |
|---|---|---|---|---|---|
| Power (toggle) | `HDMI_POWER` | NEC | `00 00` | `45 00` | OK |
| Input 1 (free cable) | `HDMI_IN[0]` | NEC | `00 00` | `15 00` | OK |
| Input 2 (Blu-ray) | `HDMI_IN[1]` | NEC | `00 00` | `18 00` | OK |
| Input 3 (Apple TV) | `HDMI_IN[2]` | NEC | `00 00` | `47 00` | OK |
| Input 4 (Raspberry Pi) | `HDMI_IN[3]` | NEC | `00 00` | `52 00` | OK |

## Tried, no effect — not in the menus

| Device | Function | Protocol | Address | Command | Note |
|---|---|---|---|---|---|
| TV | Discrete standby | RC5 | `00 00` | `3D 00` | Tested 2026-11-21. The TV only has the power toggle. |
| Amplifier | Surround modes (cycle) | NECext | `82 72` | `A8 57` | |
| Amplifier | Surround off | NECext | `82 72` | `89 76` | |
| HDMI switch | 4 IRDB generic sets (Generic/Ugreen/Prozor/Mrocioa) | NEC | `80`, `00` | various | None matched; replaced by the codes read from its remote. |

## Never send

| Device | Function | Protocol | Address | Command | Why |
|---|---|---|---|---|---|
| HDMI switch | "IR on/off" | NEC | `00 00` | `17 00` | Disables the switch's IR receiver. |

## Capturing a missing code

Point the device's original remote at the USB MCE receiver and run `uv run mce_learn.py --monitor` (or
`uv run mce_learn.py` to name buttons) in `learn-ir-codes-with-harmony/`. It prints `codes.h` literals.
