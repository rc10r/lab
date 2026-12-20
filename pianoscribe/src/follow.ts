// Practice mode: follows a player through the score. It waits at each step
// (everything written to start at the same instant, both hands) until the
// notes are heard, so it judges pitches and order, not timing.

import type { ScoreEvent } from './notation'

export type Verdict = 'ok' | 'miss'

export interface Heard {
  pitch: number
  /** seconds */
  time: number
  amp: number
}

interface Target {
  event: number
  pitch: number
  hit: boolean
}

interface Step {
  q: number
  targets: Target[]
}

// Semitones from a fundamental to its 2nd..6th harmonics.
const HARMONICS = [12, 19, 24, 28, 31]
// How far ahead a heard note may match: a skipped or unheard step must not stall the page.
const LOOKAHEAD = 2

export class Follower {
  private steps: Step[] = []
  private at = 0
  /** verdict per event index, once decided */
  readonly verdicts = new Map<number, Verdict>()
  wrong = 0
  /** the most recent wrong pitch, for display */
  lastWrong: number | null = null

  constructor(private events: ScoreEvent[]) {
    const byQ = new Map<number, Step>()
    events.forEach((ev, i) => {
      let step = byQ.get(ev.q)
      if (!step) {
        step = { q: ev.q, targets: [] }
        byQ.set(ev.q, step)
      }
      for (const pitch of ev.pitches) step.targets.push({ event: i, pitch, hit: false })
    })
    this.steps = [...byQ.values()].sort((a, b) => a.q - b.q)
  }

  get done(): boolean {
    return this.at >= this.steps.length
  }

  /** Event indices the player is expected to play now. */
  get current(): number[] {
    const step = this.steps[this.at]
    return step ? [...new Set(step.targets.map((t) => t.event))] : []
  }

  get total(): number {
    return this.events.length
  }

  get right(): number {
    let n = 0
    for (const v of this.verdicts.values()) if (v === 'ok') n++
    return n
  }

  get missed(): number {
    return this.verdicts.size - this.right
  }

  /** Close steps `from`..`to` (exclusive): an event is right only if all its notes were hit. */
  private settle(from: number, to: number) {
    for (let i = from; i < to; i++) {
      const byEvent = new Map<number, boolean>()
      for (const t of this.steps[i].targets) byEvent.set(t.event, (byEvent.get(t.event) ?? true) && t.hit)
      for (const [event, ok] of byEvent) this.verdicts.set(event, ok ? 'ok' : 'miss')
    }
  }

  /** Feed notes heard since the last call, oldest first. */
  hear(batch: Heard[]) {
    for (const h of batch) {
      if (this.done) return
      if (this.match(h.pitch)) continue
      if (this.explained(h, batch)) continue
      this.wrong++
      this.lastWrong = h.pitch
    }
  }

  private match(pitch: number): boolean {
    for (let k = 0; k <= LOOKAHEAD && this.at + k < this.steps.length; k++) {
      const target = this.steps[this.at + k].targets.find((t) => !t.hit && t.pitch === pitch)
      if (!target) continue
      if (k > 0) {
        this.settle(this.at, this.at + k)
        this.at += k
      }
      target.hit = true
      if (this.steps[this.at].targets.every((t) => t.hit)) {
        this.settle(this.at, this.at + 1)
        this.at++
      }
      return true
    }
    return false
  }

  /**
   * A heard note that matches nothing is not always a wrong key: the detector
   * reports overtones of loud notes, and re-reports a held note when one of
   * its overtones is struck. Neither should count against the player.
   */
  private explained(h: Heard, batch: Heard[]): boolean {
    const near = [this.steps[this.at - 1], this.steps[this.at]].flatMap((s) => s?.targets ?? [])
    // an overtone of something just played or expected
    if (near.some((t) => HARMONICS.includes(h.pitch - t.pitch))) return true
    // a note already played, heard again
    if (this.steps[this.at - 1]?.targets.some((t) => t.pitch === h.pitch)) return true
    // a lower note re-triggered by one struck on its overtone at the same instant
    return batch.some((o) => Math.abs(o.time - h.time) < 0.06 && HARMONICS.includes(o.pitch - h.pitch))
  }
}
