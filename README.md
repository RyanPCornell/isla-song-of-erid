# Isla and the Song of Erid

The fifth Isla game, after *Isla and the Equation That Saved the World*. It's a 3D spelling adventure on the same engine, with an original story that picks up where the Equation left off. It's a static site with no build step, so open `index.html` through any web server.

```bash
python3 -m http.server 7871
```

## Story
Rocky went home in March. One spring night the old dish in Isla's backyard picks up chords in the static. It's a song from a little probe out past Jupiter, carrying a message from Rocky: the great song towers on Erid are going silent, one by one, and the cities can no longer hear each other.

Isla decodes the message at Goldstone, trains at astronaut school, and sets off aboard the starship *Thimble*. The math says the trip would take 32 years, far too late, so Isla works out that Rocky's twelve-note chord is a recipe for a wormhole. Near the Moon, twelve beacons play the chord, space folds into a glowing sphere, and the Thimble dives through to Erid. Erid is a world with no light, so she explores with echo-vision: every footstep and every word lights the world up in rings of sound. She meets Rocky's family, learns Eridian music at school, wins over the Council of Elders, calms the frightened Hushwing whose crust is smothering the crystals, sails a sound-sail boat across the ammonia sea in a storm, and climbs the Great Tower to sing the Great Chord. The towers answer one another across the planet. Then the team flies home, and Rocky's song comes through the static at the Cul-de-Sac Science Fair.

## Chapters (40 challenges)
| # | Chapter | Challenges |
|---|---------|-----------|
| 1 | A Song in the Static | Building the Dish · Aiming the Dish · Tuning the Receiver · The Song in the Static |
| 2 | Goldstone | Point the Great Dish · The Campfire Under the Dishes · Decode in Base Six · Rocky's Message |
| 3 | Astronaut School | The Giant Pool · The Centrifuge · Suiting Up |
| 4 | The Starship Thimble | The Garden in Space · How Long to Erid? · Through the Comet's Tail · Strap In! |
| 5 | Echo-Vision | The Landing Pad · Rocky's Family · Echo Tag |
| 6 | The City of Song | The Market of Sounds · Eridian School · The Secret of Harmony · The First Silent Tower |
| 7 | The Council of Elders | The Council Hall · Basalt's Doubts · The Vote |
| 8 | The Crystal Caverns | Into the Deep · The Quiet Rot · The Hushwing · A Lullaby for the Hushwing |
| 9 | The Ammonia Sea | The Sound-Sail Boat · The Storm Crossing · The Singing Lighthouse |
| 10 | The Great Tower | The Climb · The Harmony Equation · The Great Chord · The Song Returns |
| 11 | The Long Way Home | Goodbye Gifts · Earth Listens |
| 12 | The Science Fair | Tik Meets Earth Animals · The Last Bee |

The word challenges cover the whole 450-word spelling bee list, and the Word Tracker shows progress. There are also math challenges (base six, travel time, harmony ratios), two chase rides (the comet's tail and the storm crossing), side quests from helpers, and a souvenir hat in each chapter.

## What's new in this game
- **Echo-vision** (`js/echo.js`): on Erid the world is dark, and footsteps, spoken words and singing towers light it up in expanding rings.
- Suits and helmets for the team on Erid, and Rocky's travel bubble on Earth (`CAST.eridMode`).
- Fourteen cutscenes (`js/scenes.js`): intro, static, message, liftoff, wormhole, arrival, silence, council, descent, hushwing, storm, song, homecoming and finale. The captions are in `js/story.js` (`CINE`).
- **The wormhole** (`js/wormhole.js`): a lensed sphere that shows the sky on the other side bent around its edge, with a bright ring, and a twisting tunnel of colour, star streaks, rings of sound and music notes. The `wormhole` cutscene (about 100 seconds) shows the beacons, the opening, the dive, the ride through and the exit beside Erid.
- Two new pieces of music (`erid`, `space`).

## Testing
Add `?test` to the URL to load the helpers in `js/dev-test.js`. `__run(world, stage, steps)` plays a challenge automatically, `__peek(world, stage)` shows it finished, and `__cine(name)` with `__cadv(seconds)` plays a cutscene. Progress is saved in localStorage under `isla9-`.
