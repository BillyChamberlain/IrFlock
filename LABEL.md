# AAAAAH (It Decides What You Are)

**Will Chamberlain and Tate Riddell** · Computer Coding Studio, Fall 2026

An Arduino Nano, an ultrasonic sensor and a small speaker behind a 0.96 in screen. The screen holds one face. The sensor measures how far away you are, about twenty times a second, and the face decides what you are before it reacts.

## For a stranger

From across the room there is nothing to see: a face asleep, eyes shut, three z's drifting up, `alone.` in the yellow strip. Every twenty seconds it whimpers once, quietly, and sheds a single tear.

Come inside 75 cm and it wakes up. Half a second of staring, dead silent — eyes wide, pupils darting, mouth a tiny "o", `who's there?`. It does not greet you. It waits to see what you do next.

Come inside 7.5 cm and it stops wondering. `MONSTER!!!`, and the alarm: two shrill tones in the 3–4 kHz band flipping every 80 ms at full volume, climbing higher the longer you stay. The face shakes, the pupils shrink to pinpricks, the mouth opens all the way.

Step back and it forgets you in five seconds, and goes back to sleep.

## To one

The piece does not react to you. It **names** you, out loud, in a strip at the top of the screen, and then panics about the name it chose. Being looked at is the whole experience: a stranger becomes a monster by leaning in to see what the thing is doing.

| It reads | It calls you | It does |
|---|---|---|
| under 7.5 cm, held 1 s | **MONSTER** | screams, shakes, pupils to pinpricks |
| under 75 cm, held 0.5 s | **STRANGER** | silent, wide darting eyes, "who's there?" |
| 75 cm or more, held 5 s | **ALONE** | falls asleep and whimpers every 20 s |

Readings are smoothed and each name has a hold, so one bad echo doesn't rename anybody. Every number above is a distance in centimetres; the names are the piece's opinion.
