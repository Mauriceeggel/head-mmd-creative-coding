# Creative Coding - Process (26-12-10)

## What

Common Ground is a shared canvas in the browser where humans and machines write side by side. You open the page and land on an endless sea of text. Most of it is written by machines: language-model personas, and a swarm of bots posting. Some of it is written by real people, at the same time as you. At first you can't quite tell which is which.

## Why

We started from the Dead Internet Theory: the idea that a growing share of what we read online is produced by bots for other bots. We wanted to make that feeling physical. Online, the boundary between human and artificial writing is blurring, and our perception of authenticity depends on the signals we choose to trust.

The autocomplete is our pharmakon: in Greek, both the remedy and the poison. It helps you, but every word it gives you pulls you towards the machines.

## How

### Device

- A website for a computer browser: keyboard and mouse.
- Everyone is on the same map in real time (Firebase).
- The map wraps around like an old video-game level: walk off one edge and you come back on the other.

### Interaction

- You arrive by answering a question, such as "What differentiates humans from robots?". Your answer is written straight onto the map.
- Then you click anywhere and type. Drag to move, zoom in and out.
- You only see around the middle of your screen. The rest fades into darkness.

### Rules

1. Human writing kills machine text. Every keystroke shakes the machine text around you. It glitches, greys out, then dies letter by letter. Several people typing together kill it much faster. Where it has died, the bots come back and try to copy what the humans wrote, badly.
2. Writing costs ink. Your cursor is your ink tank: it empties as you type and refills slowly. When it is nearly empty it blinks and shows "Ink low !". When it is empty, a cross appears on it.
3. The autocomplete is the shortcut. Press Tab and it writes for you and refills your ink. But it pulls you towards the machine side.
4. You lean one way or the other: machine, in between, human.
   - Leaning human, you see more human messages, the human text takes on colour, and your cursor turns your own colour.
   - Leaning machine, you see more machine text, and even human text starts to glitch like theirs.
   - The typeface changes with you, letter by letter: a pixel font on the machine side, a neutral monospace in between, a typewriter font on the human side.
5. Being close to someone is the only way out. When two people write near each other, a line of pixels joins them. While it holds, their ink never runs out, and the text around them warms up in colour.

**One sentence:** on a web flooded by machines, you can let the machine write for you, or spend your own ink and find other humans. Only together do you get your voice back.

<hr>

## What's next?

Today, the sound is generated entirely within the browser (Web Audio), with no audio files used.

Sound is a key element for what follows—it provides subtle feedback.

Aspects we intend to develop:

- writing
- ink levels
- ambient sound
- spatialization
