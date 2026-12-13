# AAAAAH (It Decides What You Are)

A face on a 0.96 in screen that wakes up, decides what you are, and panics about it.

- **It sees:** how near you are, in cm, from an HC-SR04 sonar, about 20 readings a second
- **It calls you:** MONSTER, STRANGER or ALONE (nobody)
- **It does:** screams, stares or falls asleep
- **For them:** it warns you when you're too close
- **To them:** it treats closeness as a threat and anyone new as a suspect
- **It refuses:** to remember you. Every visitor starts as a stranger.

The full charter is in [SYSTEM_CHARTER.md](SYSTEM_CHARTER.md). The sketch is [`bench/name_it/name_it.ino`](bench/name_it/name_it.ino).

## State Table

Rows are checked top to bottom; the first one true for its whole hold wins.

| Name | Readings at the edge | LINE | GAP | Hold | Visitor learns it by | Piece does | For them / To them | Owner |
|---|---|---|---|---|---|---|---|---|
| MONSTER | 7.4, 7.2, 7.3 cm | 7.5 cm | none yet (it flickers at the line) | 1 s | `MONSTER!!!` in the OLED's top strip | Distorted scream at max volume, face shakes, pupils shrink | For them: you know the exact second it noticed you. To them: it screams MONSTER at whoever leans in closest, like someone with bad eyesight. | @triddell29-lgtm |
| STRANGER | 74.9, 75.3, 75.1 cm | 75 cm | 2 cm (reads STRANGER up to 77 cm) | 0.5 s | `who's there?` in the top strip | Silent, wide eyes dart around looking for you | For them: it notices you before you touch it. To them: it treats anyone new as a suspect. | @BillyChamberlain |
| ALONE (nobody) | 400 (no echo) | 75 cm or more | – | 5 s | `alone.` in the top strip | Falls asleep, one tiny whimper and a tear every 20 s | For them: it rests when nobody is there. To them: it makes leaving feel like abandoning it. | group |

**Who it gets wrong:** someone leaning in to read the label crosses 7.5 cm and gets screamed at as a MONSTER. The numbers can't tell curiosity from a threat.

## Wiring

Arduino Nano:

| Part | Pins |
|---|---|
| HC-SR04 sonar | VCC → 5V, GND → GND, TRIG → D9, ECHO → D10 |
| OLED (SSD1306, I2C) | VCC → 5V, GND → GND, SDA → A4, SCL → A5 |
| Speaker | D3 through a transistor (see `bench/scream_face/scream-wiring.png`) |

![The design sketch: the box, where the screen and the sensor face, the LEDs and the wiring list](design.jpg)

![The finished piece: Nano, sonar and OLED on a breadboard](piece.jpg)

## How to run it

1. Install the **U8g2** library (Arduino IDE → Library Manager).
2. Open `bench/name_it/name_it.ino`, pick **Arduino Nano**, and upload. If it says "not in sync", switch Tools → Processor between ATmega328P and ATmega328P (Old Bootloader).
3. Plug it into a power bank, close the Serial Monitor, and step in front of it.

## Break log

| Date | Commit | What broke | What we changed |
|---|---|---|---|
| 2026-10-27 | `e8f17a5` | The bench sketch only printed numbers; nobody could tell what it noticed | Added `scream_face` and `sound_alarm`: a face and a sound you can read without the Serial Monitor |
| 2026-11-02 | `7bdc5e9` | `scream_face` reacted to everyone the same way | `name_it`: three names (MONSTER / STRANGER / ALONE), each with its own hold |
| 2026-11-04 | `5af51a9` | We wanted the IR on its own screen | Second OLED for the IR on A1/A2, IR OUT moved to A3 |
| 2026-11-06 | `4bc8107` | The Nano struggled to run two OLEDs | Back to one OLED, sonar and IR on the same screen |
| 2026-11-23 | `4d24e97` | The face lagged and the scream was too low (Issue #343) | Redraws in 4 passes instead of 8, and the scream is a 3-4 kHz alarm |
| 2026-12-09 | none yet | With a hand held at about 7.3 cm, MONSTER flickers on and off with STRANGER | Needs a GAP; opened as an Issue |
| 2026-12-09 | this PR | `bench/table-bench.js` had a merge conflict left in it, so `bench.html` could not load its State Table | Removed the conflict; the page now uses the name the Nano prints |
| 2026-12-13 | fixes #368 | At the 75 cm line a hand wobbled between 74 and 76 cm and the name flipped between STRANGER and ALONE | A 2 cm GAP for STRANGER: it lets go at 77 cm, so the name holds at the line |

## Credits

- **Tate Riddell** (@triddell29-lgtm): MONSTER, the response (`name_it.ino`, `scream_face.ino`), the charter and the State Table. Code written with Claude.
- **Will Chamberlain** (@BillyChamberlain): STRANGER, and its row in the State Table: the readings, the hold and the response.

Live site: https://billychamberlain.github.io/IrFlock/
