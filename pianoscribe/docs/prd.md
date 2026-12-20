# Pianoscribe — product requirements

## Problem

Someone plays a tune on a piano or a flute, or hears one, and wants it on
paper — and then wants to learn it. Doing that today means notation software, a
MIDI keyboard, or an online service that takes the recording away.

## Goal

A page that can be opened in any browser, listens, writes the sheet music, and
then listens again to help the player learn or correct it. Nothing to install,
nothing uploaded.

## Users

One person at an instrument with a laptop, tablet or phone beside it: a learner
or an amateur who can read a score. Not an engraver preparing a publication.

## Principles

1. **One file, offline.** The app is a single HTML file that works from disk.
2. **Private.** Audio is analysed on the device and never sent anywhere.
3. **Simple.** A handful of buttons. No export formats, no accounts, no
   settings that need a manual.
4. **Honest about hearing.** The page shows what it heard; it does not guess
   silently. Where it cannot know (which of two takes was right), it says so by
   keeping only what is confirmed.

## User stories and acceptance criteria

### US-1 Transcribe while playing

As a player, I press Listen and play; the score appears as I go.

- AC-1.1 Sources: microphone; system or tab audio where the browser offers it;
  an audio or video file.
- AC-1.2 While listening, notes appear on the sheet without pressing Stop.
- AC-1.3 The sheet shows title, tempo, key signature, meter, bars, ties and rests.
- AC-1.4 Tempo and key are detected, and each can be set by hand, along with
  the meter, the shortest note value, the hand split and the sensitivity. A
  change redraws the sheet without listening again.
- AC-1.5 Print gives the score alone, without the controls.

### US-2 Hear it back

As a player, I press Play to hear what was written.

- AC-2.1 The score plays at its tempo with a pleasant instrument-like sound
  (piano or flute, matching the instrument setting).
- AC-2.2 Each note is highlighted while it sounds, and the page scrolls to keep
  it in view.
- AC-2.3 Stop silences it at once and clears the highlights.

### US-3 Practise the piece

As a learner, I press Practice and play the piece; the page follows me and
shows how I am doing.

- AC-3.1 The notes to play next are highlighted; the page scrolls with me.
- AC-3.2 A note played correctly turns green. A note skipped turns red.
- AC-3.3 A wrong key is counted and named in the status line, and does not move
  my place.
- AC-3.4 It waits for me: there is no penalty for slowness.
- AC-3.5 At the end, a summary: how many right, missed, and wrong keys.

### US-4 Refine the sheet by playing it again

As a player whose first take had slips, I press Add a take and play the piece
again, as many times as I like; the sheet improves.

- AC-4.1 A take may be at a different tempo and start after any silence.
- AC-4.2 With two takes the sheet keeps only notes both contain. From three, a
  note stays when most takes contain it — so one wrong key, one extra note or
  one missed note is corrected.
- AC-4.3 A take that is not the same piece is left out, and the page says so.
- AC-4.4 The status shows how many takes are in the sheet. Clear starts over.

### US-5 Flute

As a flautist (flûte traversière), I choose Flute and get a flute part.

- AC-5.1 One treble staff; no hand split.
- AC-5.2 One note at a time: slurred notes are separated, and notes outside the
  flute's range (B3–D7) are dropped.
- AC-5.3 Play uses a flute-like voice; Practice and Add a take work as for piano.

### US-6 Works where it is opened

- AC-6.1 Opened from disk or any static host, in a current Chromium, Firefox or
  Safari.
- AC-6.2 Embedded where the browser forbids the microphone, the page says so
  and offers only what works (files, Play).
- AC-6.3 Usable at a 375 px wide screen without horizontal scrolling.

## Non-goals

- Export to MusicXML, MIDI, ABC or PDF (print covers paper). ABC and MIDI export
  existed and were removed on 2026-12-17 to keep the page simple.
- Publication-quality engraving: independent voices, triplets, pedal, dynamics,
  articulations, pickup bars, repeats.
- Other instruments, ensembles, or singing. (The detector is not instrument
  specific, so they may partly work; nothing is tuned or promised.)
- Judging rhythm in Practice.
- Saving sheets between visits, accounts, sharing.

## Open questions

- Accuracy on real instruments is unmeasured (see the specs' verification
  table). The first real session decides whether the thresholds need tuning.
- Should a sheet survive a reload (local storage)? Not asked for yet.
- Should Add a take accept a file as well as live audio? Today it is live only,
  so it is unavailable where the microphone is.
