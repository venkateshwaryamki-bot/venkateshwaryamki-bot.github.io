"""THE LAST HARVEST - Episode 01: single source of truth for timing.

Builds timeline.json (shots, subtitles, sound cues) and episode-01.srt.
Every shot has a duration; times are computed by stacking them.
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)

SHOTS = []


def shot(scene, dur, kind, subs=(), sfx=(), **params):
    SHOTS.append(dict(scene=scene, dur=dur, kind=kind, subs=list(subs), sfx=list(sfx), params=params))


def say(who, text, at=0.1, dur=None):
    if dur is None:
        dur = max(0.9, len(text) / 17.0)
    return dict(who=who, text=text, at=at, dur=dur)


# ---------------- SCENE 1 - THE ARRIVAL ----------------
shot(1, 2.4, "exterior", sfx=[dict(at=0.0, k="thunder_far"), dict(at=1.5, k="lightning")], flashes=[0.05, 1.5])
shot(1, 2.3, "wide", push=[1.0, 1.18], focus="khan",
     subs=[say("KHAN", "Do you idiots know what time it is?", 0.15, 2.1)])
shot(1, 3.7, "single", who="chari", expr="nervous", push=[1.0, 1.06], hand=1.0,
     subs=[say("CHARI", "Yes, Dada. Time to sleep.", 0.05, 1.5),
           say("CHARI", "But apparently, our fate has other plans.", 1.6, 2.05)],
     sfx=[dict(at=3.45, k="pluck")])
shot(1, 0.8, "single", who="khan", expr="stare", push=[1.08, 1.16], hand=0.2)
shot(1, 2.3, "single", who="chari", expr="sheepish", push=[1.04, 1.04], hand=1.2,
     subs=[say("CHARI", "Sorry. Just checking if comedy is still allowed.", 0.05, 2.2)])
shot(1, 0.9, "slam", sfx=[dict(at=0.18, k="slam")])

# ---------------- SCENE 2 - THE BOSS ----------------
shot(2, 2.8, "single", who="khan", expr="smug", prop="lighter", push=[1.0, 1.07], hand=0.2,
     subs=[say("KHAN", "Chari, one day your mouth will get you killed.", 0.25, 2.5)],
     sfx=[dict(at=0.05, k="lighter")])
shot(2, 2.5, "single", who="chari", expr="sheepish", look=-1, push=[1.0, 1.03], hand=0.8,
     subs=[say("CHARI", "At least then I'll finally get some peace, Dada.", 0.05, 2.35)],
     sfx=[dict(at=2.35, k="pluck2")])
shot(2, 0.7, "single", who="padma", expr="smile", push=[1.02, 1.05], hand=0.1)
shot(2, 3.3, "single", who="padma", expr="smile", push=[1.05, 1.1], hand=0.1,
     subs=[say("PADMANABHA", "Can we get to the point?", 0.05, 1.3),
           say("PADMANABHA", "Some of us have important things to do tomorrow.", 1.35, 1.9)])
shot(2, 4.2, "single", who="khan", expr="smug", prop="cigarette", push=[1.0, 1.1], hand=0.2,
     subs=[say("KHAN", "Important? What exactly do you do, Padmanabha?", 0.05, 2.3),
           say("KHAN", "Apart from smiling and cheating people?", 2.4, 1.75)],
     sfx=[dict(at=4.0, k="pluck")])
shot(2, 2.6, "single", who="padma", expr="cold", push=[1.04, 1.12], hand=0.1,
     subs=[say("PADMANABHA", "At least I don't need to shout to make people listen.", 0.05, 2.45)])
shot(2, 1.1, "single", who="khan", expr="stare", prop="cigarette", turn=True, push=[1.12, 1.3], hand=0.15)

# ---------------- SCENE 3 - THE REASON FOR THE MEETING ----------------
shot(3, 1.3, "photo_place", sfx=[dict(at=0.3, k="photo_slide"), dict(at=0.0, k="motif_start")])
shot(3, 1.4, "single", who="khan", expr="grave", prop="cigarette", push=[1.05, 1.1], hand=0.2,
     subs=[say("KHAN", "Twelve years.", 0.15, 1.2)])
shot(3, 1.4, "single", who="chari", expr="confused", push=[1.0, 1.04], hand=0.9,
     subs=[say("CHARI", "What about twelve years?", 0.05, 1.3)])
shot(3, 2.7, "photo", push=[1.0, 1.15],
     subs=[say("KHAN", "Twelve years since we thought everything was over.", 0.1, 2.5)])
shot(3, 2.8, "single", who="padma", expr="smile", push=[1.02, 1.1], hand=0.1,
     subs=[say("PADMANABHA", "Don't tell me someone has started digging into the past.", 0.05, 2.65)])
shot(3, 1.8, "single", who="khan", expr="grave", prop="cigarette", look=1, push=[1.1, 1.32], hand=0.1,
     subs=[say("KHAN", "Someone already has.", 0.2, 1.5)])
shot(3, 0.9, "single", who="padma", expr="cold", push=[1.1, 1.16], hand=0.15)
shot(3, 0.8, "single", who="chari", expr="afraid", push=[1.05, 1.1], hand=1.3,
     subs=[say("CHARI", "Who?", 0.05, 0.7)])
shot(3, 1.5, "single", who="shankar", expr="neutral", look=0.6, lookdown=1, push=[1.0, 1.06], hand=0.0)

# ---------------- SCENE 4 - THE OLD MAN SPEAKS ----------------
shot(4, 1.2, "hand_photo", push=[1.0, 1.08], sfx=[dict(at=0.0, k="drone_deep")])
shot(4, 2.4, "single", who="shankar", expr="neutral", push=[1.0, 1.08], hand=0.0,
     subs=[say("SHANKAR", "You called us here because you're afraid.", 0.1, 2.25)])
shot(4, 1.6, "single", who="khan", expr="angry", prop="cigarette", push=[1.05, 1.12], hand=0.4,
     subs=[say("KHAN", "Watch your words, old man.", 0.05, 1.5)])
shot(4, 3.0, "single", who="shankar", expr="neutral", push=[1.06, 1.14], hand=0.0,
     subs=[say("SHANKAR", "Funny. Twelve years ago,", 0.1, 1.3),
           say("SHANKAR", "you weren't afraid of anything.", 1.45, 1.5)])
shot(4, 0.8, "wide", push=[1.25, 1.27], focus="table")
shot(4, 2.0, "single", who="shankar", expr="neutral", push=[1.14, 1.24], hand=0.0,
     subs=[say("SHANKAR", "Especially when he was alive.", 0.15, 1.8)])
shot(4, 0.7, "single", who="chari", expr="afraid", push=[1.08, 1.1], hand=1.3,
     subs=[say("CHARI", "Who?", 0.05, 0.6)])
shot(4, 1.9, "single", who="shankar", expr="neutral", look=-1, push=[1.25, 1.42], hand=0.0,
     subs=[say("SHANKAR", "The man you buried.", 0.15, 1.6)],
     sfx=[dict(at=1.45, k="sub_impact")])
shot(4, 0.8, "ecu_eyes", who="chari", expr="afraid")
shot(4, 0.8, "single", who="padma", expr="shaken", push=[1.2, 1.28], hand=0.2)
shot(4, 0.9, "fingers")

# ---------------- SCENE 5 - THE PHONE CALL ----------------
shot(5, 1.1, "phone", push=[1.0, 1.04], ring=True, sfx=[dict(at=0.0, k="ring", lvl=0.8)])
shot(5, 1.0, "wide", push=[1.0, 1.0], focus="table", freeze=True)
shot(5, 1.3, "phone", push=[1.1, 1.35], ring=True, sfx=[dict(at=0.0, k="ring", lvl=0.9)])
shot(5, 1.5, "single", who="chari", expr="afraid", push=[1.0, 1.03], hand=1.0,
     subs=[say("CHARI", "Who's calling at this hour?", 0.05, 1.4)])
shot(5, 1.1, "single", who="padma", expr="shaken", push=[1.1, 1.13], hand=0.3,
     subs=[say("PADMANABHA", "Don't touch it.", 0.05, 1.0)])
shot(5, 1.0, "phone", push=[1.35, 1.45], ring=True, sfx=[dict(at=0.0, k="ring", lvl=1.0)])
shot(5, 1.3, "single", who="khan", expr="grave", prop="receiver", push=[1.0, 1.08], hand=0.3,
     sfx=[dict(at=0.15, k="pickup")],
     subs=[say("KHAN", "Hello?", 0.55, 0.75)])
shot(5, 1.6, "phone", push=[1.45, 1.6], lifted=True, sfx=[dict(at=0.0, k="static"), dict(at=0.6, k="reverse_swell")],
     subs=[say("", "[static . . . breathing]", 0.1, 1.4)])
shot(5, 1.4, "single", who="khan", expr="frozen", prop="receiver", push=[1.1, 1.18], hand=0.0,
     subs=[say("UNKNOWN VOICE", "Missed me?", 0.15, 1.2)], sfx=[dict(at=0.15, k="voice_bed", dur=1.1)])
shot(5, 1.2, "single", who="khan", expr="frozen", prop="receiver", push=[1.18, 1.24], hand=0.0,
     subs=[say("KHAN", "Who is this?", 0.1, 1.05)])
shot(5, 2.2, "phone", push=[1.6, 1.7], lifted=True,
     subs=[say("UNKNOWN VOICE", "You really don't recognise my voice?", 0.05, 1.85)],
     sfx=[dict(at=0.05, k="voice_bed", dur=1.8), dict(at=1.95, k="disconnect")])
shot(5, 1.2, "ecu_eyes", who="khan", expr="frozen", sfx=[dict(at=0.1, k="busy")])

# ---------------- SCENE 6 - THE FINAL REVEAL ----------------
shot(6, 1.0, "receiver_down", sfx=[dict(at=0.65, k="hangup")])
shot(6, 1.2, "single", who="padma", expr="shaken", push=[1.1, 1.14], hand=0.2,
     subs=[say("PADMANABHA", "Who was it?", 0.05, 1.05)])
shot(6, 0.8, "single", who="khan", expr="frozen", prop="cigarette", push=[1.2, 1.25], hand=0.0)
shot(6, 1.0, "phone", push=[1.2, 1.4], ring=True, sfx=[dict(at=0.0, k="ring", lvl=1.0)])
shot(6, 2.5, "callerid", push=[1.0, 1.1], sfx=[dict(at=0.0, k="kiran_hit")])
shot(6, 1.0, "single", who="shankar", expr="smile", push=[1.0, 1.06], hand=0.0)
shot(6, 2.6, "single", who="shankar", expr="smile", push=[1.06, 1.16], hand=0.0,
     subs=[say("SHANKAR", "Looks like the meeting has finally started.", 0.1, 2.3)],
     sfx=[dict(at=2.45, k="music_cut")])
shot(6, 0.5, "black")
shot(6, 3.2, "title")

# ---------------- build ----------------
t = 0.0
subs_abs = []
cues = []
for i, s in enumerate(SHOTS):
    s["id"] = i
    s["t0"] = round(t, 3)
    for sb in s["subs"]:
        subs_abs.append(dict(t0=round(t + sb["at"], 3), t1=round(t + sb["at"] + sb["dur"], 3),
                             who=sb["who"], text=sb["text"], shot=i))
    for c in s["sfx"]:
        cc = dict(c)
        cc["t"] = round(t + c["at"], 3)
        cues.append(cc)
    t += s["dur"]
TOTAL = round(t, 3)

scene_starts = {}
for s in SHOTS:
    scene_starts.setdefault(s["scene"], s["t0"])

data = dict(fps=24, width=1080, height=1920, total=TOTAL, shots=SHOTS, subs=subs_abs, cues=cues,
            scenes=scene_starts)
with open(os.path.join(HERE, "timeline.json"), "w") as f:
    json.dump(data, f, indent=1)


def ts(x):
    ms = int(round(x * 1000))
    return "%02d:%02d:%02d,%03d" % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


names = {"KHAN": "KHAN DADA", "CHARI": "CHARI", "PADMANABHA": "PADMANABHA", "SHANKAR": "SHANKAR",
         "UNKNOWN VOICE": "UNKNOWN VOICE", "": ""}
with open(os.path.join(OUT, "episode-01.srt"), "w") as f:
    for n, sb in enumerate(subs_abs, 1):
        who = names[sb["who"]]
        line = (who + ": " if who else "") + sb["text"]
        f.write("%d\n%s --> %s\n%s\n\n" % (n, ts(sb["t0"]), ts(sb["t1"]), line))

if __name__ == "__main__":
    print("total", TOTAL, "shots", len(SHOTS), "subs", len(subs_abs))
    print("scenes", scene_starts)

with open(os.path.join(HERE, "timeline.js"), "w") as f:
    f.write("window.TIMELINE = " + json.dumps(data) + ";\n")
