# The Last Harvest — Episode 01: The Meeting

## What's in this folder

| File | What it is |
|---|---|
| `episode-01.mp4` | 90 s, 1080×1920 vertical animated episode. It has every shot, voiced dialogue (Kokoro TTS) with lip-sync, burned-in subtitles, the original score and sound design, and the KIRAN reveal and title card. |
| `audio/dialogue.wav` | The dialogue stem on its own. |
| `audio/final_mix.wav` | The finished mix: dialogue about 19 dB above the score, with the score ducked under speech. |
| `episode-01.srt` | Subtitles for every spoken line, timed to the cut. Upload it to YouTube or Instagram, or use it as the dialogue cue sheet when recording voices. |
| `audio/score_sfx.wav` | The music and effects stem (48 kHz stereo), with no dialogue. |
| `src/` | Source code that rebuilds everything (see the end of this file). |

The animatic fixes the timing. Every shot below has an exact start and length, so AI-generated or live-action clips can replace the animatic shots one for one and the score will still line up.

---

## Character lock sheet

Generate these four reference portraits first, then reuse them as image references for every shot so the faces stay consistent across the series.

**Shared style for all prompts:** *cinematic still, rural Telangana farmhouse interior at night, low-key lighting, one dim yellow tungsten bulb and a flickering tube light, cold blue moonlight from a barred window, muted olive green, dirty yellow, deep brown, charcoal palette, shallow depth of field, 35mm film grain, realistic skin texture, vertical 9:16.*

- **KHAN DADA** (about 50): broad heavy build, thick black handlebar moustache, short black hair greying at the temples, heavy brows, intimidating face, dark charcoal shirt with an open collar, thin gold chain, gold ring on the right ring finger, expensive steel watch. Arrogant and theatrical.
- **CHARI** (about 40): thin wiry build, messy uncombed hair, large expressive eyes, light stubble, an ordinary olive checked shirt, nervous posture. He looks foolish but watches everything.
- **PADMANABHA SIMHA** (about 45): well-groomed, neatly side-parted combed hair, clean-shaven with a trim moustache, crisp off-white formal shirt buttoned up, expensive-looking watch. Calm, polished, a smile that never reaches his eyes.
- **SHANKAR** (60–65): lean, grey thinning hair, deep wrinkles, grey stubble, deep-set eyes, a simple white shirt and dhoti. He barely moves.

## Voice cast (Kokoro TTS, as used in `episode-01.mp4`)

Kokoro-82M is Apache-2.0 and runs locally through `kokoro-onnx`. Each character is a blend of two Kokoro voice styles, then pitch-shifted and processed (`src/voices.py`):

| Character | Kokoro blend | Speed | Pitch | Processing |
|---|---|---|---|---|
| Khan Dada | 55% `am_onyx` + 45% `hm_omega` | 0.90 | −1.5 st | light grit |
| Chari | 50% `am_eric` + 50% `hm_psi` | 1.12 | +0.8 st | clean, fast |
| Padmanabha | 60% `hm_psi` + 40% `bm_daniel` | 0.95 | −0.3 st | clean, polished |
| Shankar | 50% `bm_lewis` + 50% `hm_omega` | 0.84 | −2.2 st | rasp |
| Unknown voice | 60% `am_echo` + 40% `jm_kumo` | 0.86 | −2.8 st | telephone band (350 Hz–3.2 kHz), saturation, line hiss |

To re-cast, edit `CAST` in `src/voices.py` and rerun the build.

## Voice design briefs (for ElevenLabs Voice Design or real actors)

| Character | Brief | Test line |
|---|---|---|
| Khan Dada | Deep, rough, confident Indian-English male of 50 with a Telangana/Hyderabadi lilt. Slow and heavy when threatening, laughs at his own jokes. | "Chari, one day your mouth will get you killed." |
| Chari | Fast, slightly high-pitched, nervous comic Indian-English male of 40 who talks too much. | "Sorry. Just checking if comedy is still allowed." |
| Padmanabha | Calm, polished, controlled, low-volume Indian-English male of 45. Diplomatic, never raises his voice. | "At least I don't need to shout to make people listen." |
| Shankar | Low, slow, raspy old Indian male of 63. Dry and quiet, almost casual. | "Looks like the meeting has finally started." |
| Unknown voice | Male voice with telephone-band filtering (350 Hz–3.2 kHz) and light static. It must stay intelligible. | "You really don't recognise my voice?" |

## Shot list with generation prompts

The times are from the finished cut. "Push" means a slow push-in, and "hand" means slight handheld movement.

| # | Time | Shot | Prompt / action |
|---|---|---|---|
| 1 | 0:00.0 (2.4s) | EXT farmhouse | Isolated old farmhouse at night, dry farmland furrows stretching into darkness, wind in the trees, distant lightning. Super: "MALLEPALLY, TELANGANA · 11:47 PM". |
| 2 | 0:02.4 (2.3s) | INT wide, push to Khan | Wooden table with four chairs and an old landline at its centre. Khan at the head, Chari fidgeting on the left, Shankar by the window on the right, Padmanabha's back in the foreground. Ceiling fan turning. KHAN: "Do you idiots know what time it is?" |
| 3 | 0:04.7 (3.7s) | MCU Chari | Nervous, hands rubbing. "Yes, Dada. Time to sleep. But apparently, our fate has other plans." |
| 4 | 0:08.4 (0.8s) | MCU Khan | A terrifying stare. Slow push. |
| 5 | 0:09.2 (2.3s) | MCU Chari | A sheepish smile. "Sorry. Just checking if comedy is still allowed." |
| 6 | 0:11.5 (0.9s) | Insert: hand | Khan's ringed hand slams the table and the ashtray jumps. |
| 7 | 0:12.4 (2.8s) | MCU Khan | Lights a cigarette, the gold ring catching the flame. "Chari, one day your mouth will get you killed." |
| 8 | 0:15.2 (2.5s) | MCU Chari | Avoiding eye contact. "At least then I'll finally get some peace, Dada." |
| 9–10 | 0:17.7 (4.0s) | MCU Padmanabha | A faint smile. "Can we get to the point? Some of us have important things to do tomorrow." |
| 11 | 0:21.7 (4.2s) | MCU Khan | Smoking, mocking. "Important? What exactly do you do, Padmanabha? Apart from smiling and cheating people?" |
| 12 | 0:25.9 (2.6s) | MCU Padmanabha | Cold. "At least I don't need to shout to make people listen." |
| 13 | 0:28.5 (1.1s) | Khan turns | Silence. Khan slowly turns. Hold longer than is comfortable. |
| 14 | 0:29.6 (1.3s) | Insert, top-down | Khan's hand places a worn photograph on the table. |
| 15–16 | 0:30.9 (2.8s) | Khan / Chari | "Twelve years." / "What about twelve years?" |
| 17 | 0:33.7 (2.7s) | Insert: photo, push | Faded sepia photo of five men outside a farmhouse. Four resemble the men in the room; the fifth face is water-damaged and torn and **must not be identifiable**. V.O. KHAN: "Twelve years since we thought everything was over." |
| 18 | 0:36.4 (2.8s) | MCU Padmanabha | "Don't tell me someone has started digging into the past." |
| 19 | 0:39.2 (1.8s) | MCU Khan, push | "Someone already has." |
| 20–22 | 0:41.0 (3.2s) | Padmanabha / Chari / Shankar | Padmanabha's smile disappears. Chari: "Who?" Nobody answers. Shankar looks down at the photo. |
| 23 | 0:44.2 (1.2s) | Insert | Shankar's weathered hand resting on the photograph, in moonlight. |
| 24–30 | 0:45.4 (12.4s) | Shankar / Khan / Chari | "You called us here because you're afraid." / "Watch your words, old man." / "Funny. Twelve years ago, you weren't afraid of anything." / pause / "Especially when he was alive." / "Who?" / "The man you buried." (sub-bass hit) |
| 31–33 | 0:57.8 (2.5s) | ECU Chari's eyes, Padmanabha, Khan's fingers | Reactions. Khan's fingers tighten around the cigarette and ash falls. |
| 34–36 | 1:00.3 (3.4s) | Phone, push | The landline rings, dry and old-fashioned. All four freeze. The camera creeps towards the phone. |
| 37–38 | 1:03.7 (2.6s) | Chari / Padmanabha | "Who's calling at this hour?" / "Don't touch it." |
| 39–40 | 1:06.3 (2.3s) | Phone, then Khan | It rings again. Khan picks up. "Hello?" |
| 41–44 | 1:08.6 (6.4s) | Phone / Khan | Static and breathing. UNKNOWN VOICE: "Missed me?" Khan goes still. "Who is this?" UNKNOWN: "You really don't recognise my voice?" Click. |
| 45 | 1:15.0 (1.2s) | ECU Khan's eyes | A busy tone. |
| 46–48 | 1:16.2 (3.0s) | Receiver down, Padmanabha, Khan | Khan sets the receiver down. "Who was it?" Khan doesn't answer. |
| 49 | 1:19.2 (1.0s) | Phone | It rings once more. |
| 50 | 1:20.2 (2.5s) | **Insert: caller ID** | Backlit green LCD reading **CALLER ID: KIRAN**, large and readable. Bass hit and metallic sting. |
| 51–52 | 1:22.7 (3.6s) | MCU Shankar | A slow smile. Almost casually: "Looks like the meeting has finally started." The music cuts. |
| 53 | 1:26.3 (0.5s) | Black | Silence. |
| 54 | 1:26.8 (3.2s) | Title card | THE LAST HARVEST · EPISODE 01 — THE MEETING · TO BE CONTINUED. |

## Continuity guardrails (held in this cut)

- The fifth man in the photo stays unidentified, because his face is damaged.
- Nothing explains what happened twelve years ago.
- Nothing says whether Kiran is alive, dead or an impersonator.
- Shankar is the only man who is never rattled. Khan cracks visibly, freezing on the phone and his fingers tightening. Padmanabha quietly challenges Khan.

## Rebuild

```bash
cd src
python3 timeline.py                 # timing source of truth: timeline.json, timeline.js, ../episode-01.srt
KOKORO_DIR=/path/to/kokoro python3 voices.py   # ../audio/dialogue.wav, dialogue.json, mouth.js (pip install kokoro-onnx;
                                    #   model files from github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)
python3 audio.py                    # ../audio/score_sfx.wav (numpy only)
python3 mix.py                      # ../audio/final_mix.wav
node frames.js video | ffmpeg -f image2pipe -framerate 24 -c:v mjpeg -i - \
  -c:v libx264 -crf 20 -pix_fmt yuv420p video.mp4   # needs Playwright and Chromium
ffmpeg -i video.mp4 -i ../audio/final_mix.wav -c:v copy -c:a aac -b:a 192k -shortest ../episode-01.mp4
```

To change a line's timing, edit `src/timeline.py` and rerun all three steps. The score, effects, subtitles and picture all follow it.
