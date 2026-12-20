# Research notes (from the planning chat, 2026-11-11 → 2026-11-21)

- Cardputer ADV pinout, IR TX on G44, no IR RX: https://docs.m5stack.com/en/products/sku/K152 ,
  https://www.cnx-software.com/2025/10/23/m5stack-cardputer-adv-esp32-s3-computer-gains-improved-antenna-larger-1750-mah-battery-es8311-audio-codec/
- M5Cardputer Arduino lib (>= 1.1.0 supports ADV): https://github.com/m5stack/M5Cardputer
- M5 IR example for Cardputer/Cardputer-Adv (IRremote on GPIO 44): https://docs.m5stack.com/en/arduino/m5cardputer/ir_nec
- HomeSpan (requires arduino-esp32 >= 3.3.0, Minimal SPIFFS / >= 1.9 MB app): https://github.com/HomeSpan/HomeSpan
- HomeSpan RFControl (RMT, IR carrier): https://github.com/HomeSpan/HomeSpan/blob/master/docs/RMT.md
- HomeSpan Television services (RemoteKey 4–9/11/15, VolumeSelector 0/1): https://github.com/HomeSpan/HomeSpan/blob/master/docs/TVServices.md
- HomeSpan Sony TV IR example: https://github.com/HomeSpan/RemoteTV_Sony
- TV in bridge mode buggy since iOS 17: https://github.com/NRCHKB/node-red-contrib-homekit-bridged/issues/536
- One TV per bridge (Homebridge): https://github.com/merdok/homebridge-webos-tv
- IR code database: https://github.com/Lucaslhm/Flipper-IRDB
- Apple TV can learn any IR remote: Settings → Remotes and Devices → Learn Remote.

Added later (2026-11-22 → 2026-12-05):

- Logitech shut down the Harmony sync service (members.harmonyremote.com) in May 2025.
- Concordance / libconcord (still talks to Harmony remotes over USB, "Learn IR: Working" for the 55x series):
  https://github.com/jaymzh/concordance — see `learn-ir-codes-with-harmony/`.
- Linux `mceusb` driver: the protocol `mce_learn.py` reimplements over libusb for Windows Media Center IR receivers.
- HomeSpan 1.x had `reserveSocketConnections()`; HomeSpan 2.1 dropped it (checked in `HomeSpan.h`).
- Harmony retrofit and IR-driver prior art (Modernize Harmony 880, OMOTE): see `retrofit-harmony/README.md`.
- IR booster parts (SFH 4544, TSAL6200, BC337-40) and Reichelt references: see `hardware/ir-booster/README.md`.
