// Copy to src/secrets.h (gitignored) and fill in. Wi-Fi can also be set later from the serial CLI ('W').
#pragma once
#define WIFI_SSID     "YourWiFi"
#define WIFI_PASS     "YourPassword"
#define PAIRING_CODE  "YourCode"   // 8 digits typed in the Home app. Avoid 12345678 / 11111111 etc.
                                   // Left as is → set it from the serial CLI ('S <code>').
