// IR codes per device — copied from Flipper-IRDB (https://github.com/Lucaslhm/Flipper-IRDB) in file order:
//   {protocol, address byte1, address byte2, command byte1, command byte2}
// Status column: OK = native IRDB file for this model/family, SIB = sibling model, GUESS = needs testing.
#pragma once
#include <stdint.h>

enum Proto : uint8_t { P_NONE, P_NEC, P_NECEXT, P_SAMSUNG32, P_SIRC, P_SIRC15, P_SIRC20, P_RC5, P_RC5X };

struct IRCode {
  Proto p;
  uint8_t a0, a1;   // address bytes as listed in the Flipper .ir file
  uint8_t c0, c1;   // command bytes as listed in the Flipper .ir file
};

#define NO_CODE IRCode{P_NONE, 0, 0, 0, 0}

// ---------------------------------------------------------------------------------------------------------
// TV — Philips 37PFL7662D/12. SIB: TVs/Philips/Philips_32PFL7962D12.ir (same 2007 range, RC5 system 0).
// The TV always stays on HDMI 2 (the HDMI switch output), so no input code is needed.
// Power is a toggle only. RC5 0x3D ("system standby") was tested 2026-11-21: no effect.
const IRCode TV_POWER   = {P_RC5,  0x00, 0x00, 0x0C, 0x00};
const IRCode TV_UP      = {P_RC5X, 0x00, 0x00, 0x10, 0x00};
const IRCode TV_DOWN    = {P_RC5X, 0x00, 0x00, 0x11, 0x00};
const IRCode TV_LEFT    = {P_RC5X, 0x00, 0x00, 0x15, 0x00};
const IRCode TV_RIGHT   = {P_RC5X, 0x00, 0x00, 0x16, 0x00};
const IRCode TV_OK      = {P_RC5X, 0x00, 0x00, 0x17, 0x00};
const IRCode TV_BACK    = {P_RC5,  0x00, 0x00, 0x22, 0x00};
const IRCode TV_MENU    = {P_RC5X, 0x00, 0x00, 0x12, 0x00};
const IRCode TV_INFO    = {P_RC5,  0x00, 0x00, 0x0F, 0x00};
const IRCode TV_VOL_UP  = {P_RC5,  0x00, 0x00, 0x10, 0x00};   // RC5 (not RC5X: RC5X 0x10/0x11 are Up/Down)
const IRCode TV_VOL_DOWN= {P_RC5,  0x00, 0x00, 0x11, 0x00};
const IRCode TV_MUTE    = {P_RC5,  0x00, 0x00, 0x0D, 0x00};
const IRCode TV_CH_UP   = {P_RC5,  0x00, 0x00, 0x20, 0x00};   // Prog +/- : also cycles sources if the TV left HDMI 2
const IRCode TV_CH_DOWN = {P_RC5,  0x00, 0x00, 0x21, 0x00};

// ---------------------------------------------------------------------------------------------------------
// Amplifier — Harman Kardon AVR-145. OK: Harman_Kardon_AVR130.ir + _Converted_/CSV/H/Harman_Kardon/Receiver/128_112.ir
// NECext, address 80 70; second command byte = ~first (the CSV file lists it as 00, which is wrong).
// Discrete on/off exist. Each source's digital input (Optical 1/2) is assigned once in the AVR's own menu.
const IRCode AMP_ON       = {P_NECEXT, 0x80, 0x70, 0xC0, 0x3F};
const IRCode AMP_OFF      = {P_NECEXT, 0x80, 0x70, 0x9F, 0x60};
const IRCode AMP_VIDEO1   = {P_NECEXT, 0x80, 0x70, 0xCA, 0x35};   // Raspberry Pi (analog)
const IRCode AMP_VIDEO2   = {P_NECEXT, 0x80, 0x70, 0xCB, 0x34};   // free cable (analog)
const IRCode AMP_VIDEO3   = {P_NECEXT, 0x80, 0x70, 0xCE, 0x31};   // Apple TV (optical 2)
const IRCode AMP_DVD      = {P_NECEXT, 0x80, 0x70, 0xD0, 0x2F};   // DVD player (optical 1)
const IRCode AMP_VOL_UP   = {P_NECEXT, 0x80, 0x70, 0xC7, 0x38};
const IRCode AMP_VOL_DOWN = {P_NECEXT, 0x80, 0x70, 0xC8, 0x37};
const IRCode AMP_MUTE     = {P_NECEXT, 0x80, 0x70, 0xC1, 0x3E};   // toggle
// Sound / surround modes: second address 82 72 (AVR130.ir has Ok 82 72 84 7B, so byte 2 = ~cmd). Names from
// _Converted_/CSV/H/Harman_Kardon/Receiver/130_114.ir. Tested 2026-11-22 (see docs/ir-codes.md).
const IRCode AMP_DOLBY     = {P_NECEXT, 0x82, 0x72, 0x50, 0xAF};   // OK — Dolby (Pro Logic II / Digital)
const IRCode AMP_DTS_NEO6  = {P_NECEXT, 0x82, 0x72, 0xA1, 0x5E};   // OK
const IRCode AMP_LOGIC7    = {P_NECEXT, 0x82, 0x72, 0xA2, 0x5D};   // OK
const IRCode AMP_STEREO    = {P_NECEXT, 0x82, 0x72, 0x9B, 0x64};   // OK
const IRCode AMP_DIGITAL   = {P_NECEXT, 0x82, 0x72, 0x54, 0xAB};   // OK — digital input select (optical/coax)
// Unconfirmed — no effect when tried, kept in case they only work with the matching source (not in the menu):
const IRCode AMP_DTS       = {P_NECEXT, 0x82, 0x72, 0xA0, 0x5F};   // may need a DTS source playing
const IRCode AMP_NIGHT     = {P_NECEXT, 0x82, 0x72, 0x96, 0x69};   // may need a Dolby Digital source playing
// No effect, dropped: Surround modes A8 57, Surround off 89 76.

// ---------------------------------------------------------------------------------------------------------
// Blu-ray — LG BD player, remote AKB72975301. OK: Blu-Ray/LG/LG_BD690.ir (+ LG_BD650L.ir, LG_BlueRay.ir).
// Samsung32, address 2D. Power is a toggle only.
const IRCode DVD_POWER = {P_SAMSUNG32, 0x2D, 0x00, 0x30, 0x00};
const IRCode DVD_PLAY  = {P_SAMSUNG32, 0x2D, 0x00, 0x31, 0x00};
const IRCode DVD_PAUSE = {P_SAMSUNG32, 0x2D, 0x00, 0x38, 0x00};
const IRCode DVD_STOP  = {P_SAMSUNG32, 0x2D, 0x00, 0x39, 0x00};
const IRCode DVD_EJECT = {P_SAMSUNG32, 0x2D, 0x00, 0x36, 0x00};
const IRCode DVD_UP    = {P_SAMSUNG32, 0x2D, 0x00, 0x47, 0x00};
const IRCode DVD_DOWN  = {P_SAMSUNG32, 0x2D, 0x00, 0x48, 0x00};
const IRCode DVD_LEFT  = {P_SAMSUNG32, 0x2D, 0x00, 0x59, 0x00};
const IRCode DVD_RIGHT = {P_SAMSUNG32, 0x2D, 0x00, 0x5A, 0x00};
const IRCode DVD_OK    = {P_SAMSUNG32, 0x2D, 0x00, 0x58, 0x00};
const IRCode DVD_BACK  = {P_SAMSUNG32, 0x2D, 0x00, 0x45, 0x00};   // "Exit" — works as Back (verified)
const IRCode DVD_MENU  = {P_SAMSUNG32, 0x2D, 0x00, 0x4B, 0x00};   // disc menu
const IRCode DVD_INFO  = {P_SAMSUNG32, 0x2D, 0x00, 0x3A, 0x00};

// ---------------------------------------------------------------------------------------------------------
// Apple TV — model unknown. Streaming_Devices/Apple/Apple_TV_4K_Gen2.ir (has discrete on/off).
// Older models: try Apple_TV.ir (OK EE 87 04 8E …). Last resort: Apple TV Settings → Remotes and Devices →
// Learn Remote, teaching it any of the spare codes below.
const IRCode ATV_ON    = {P_NECEXT, 0xE5, 0x87, 0x2C, 0xFE};
const IRCode ATV_OFF   = {P_NECEXT, 0xE5, 0x87, 0x2A, 0xFE};
const IRCode ATV_UP    = {P_NECEXT, 0xEE, 0x87, 0x0A, 0x8C};
const IRCode ATV_DOWN  = {P_NECEXT, 0xEE, 0x87, 0x0C, 0x8C};
const IRCode ATV_LEFT  = {P_NECEXT, 0xEE, 0x87, 0x09, 0x8C};
const IRCode ATV_RIGHT = {P_NECEXT, 0xEE, 0x87, 0x06, 0x8C};
const IRCode ATV_OK    = {P_NECEXT, 0xEE, 0x87, 0x5C, 0x8C};
const IRCode ATV_BACK  = {P_NECEXT, 0xEE, 0x87, 0x03, 0x8C};   // Menu/Back
const IRCode ATV_PLAY  = {P_NECEXT, 0xEE, 0x87, 0x5F, 0x8C};   // play/pause
const IRCode ATV_HOME  = {P_NECEXT, 0xE5, 0x87, 0x40, 0xFE};   // "TV" button

// ---------------------------------------------------------------------------------------------------------
// HDMI switch — AVIDGRAM HDMI 2.0 4-in/1-out. Codes read from its own remote (2026-11-22, with
// learn-ir-codes-with-harmony/mce_learn.py) and verified from the Cardputer. NEC, address 00.
// Power is a toggle. The remote's "IR on/off" key, NEC 00 17, is deliberately absent: it disables the switch's IR.
const IRCode HDMI_IN[4] = {{P_NEC, 0x00, 0, 0x15, 0}, {P_NEC, 0x00, 0, 0x18, 0},
                           {P_NEC, 0x00, 0, 0x47, 0}, {P_NEC, 0x00, 0, 0x52, 0}};
const IRCode HDMI_POWER = {P_NEC, 0x00, 0x00, 0x45, 0x00};
