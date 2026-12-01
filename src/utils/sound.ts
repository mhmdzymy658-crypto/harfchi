class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private vibrationEnabled = true;

  public setSettings(sound: boolean, vibration: boolean) {
    this.enabled = sound;
    this.vibrationEnabled = vibration;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public vibrate(pattern: number | number[] = 12) {
    if (!this.vibrationEnabled || typeof navigator === 'undefined') return;
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playSelectStep(stepIndex: number) {
    // Pentatonic ascending scale for pleasant letter-connection feedback
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const freq = scale[Math.min(stepIndex, scale.length - 1)];
    this.playTone(freq, 0.11, 'triangle', 0.13);
    this.vibrate(8);
  }

  public playDeselect() {
    this.playTone(420, 0.08, 'sine', 0.09);
  }

  public playClick() {
    this.playTone(620, 0.06, 'triangle', 0.08);
    this.vibrate(6);
  }

  public playShuffle() {
    this.playTone(440, 0.07, 'triangle', 0.09, 0);
    this.playTone(587, 0.08, 'triangle', 0.09, 0.05);
    this.vibrate(10);
  }

  public playSuccessWord() {
    this.playTone(523.25, 0.18, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.2, 'triangle', 0.16, 0.06);
    this.playTone(783.99, 0.26, 'sine', 0.18, 0.12);
    this.vibrate([15, 30, 20]);
  }

  public playBonusWord() {
    this.playTone(783.99, 0.15, 'sine', 0.15, 0);
    this.playTone(1046.5, 0.24, 'sine', 0.17, 0.07);
    this.vibrate([12, 20, 15]);
  }

  public playWrongWord() {
    this.playTone(230, 0.14, 'sawtooth', 0.07, 0);
    this.playTone(190, 0.18, 'sawtooth', 0.06, 0.07);
    this.vibrate(25);
  }

  public playAlreadyFound() {
    this.playTone(480, 0.1, 'sine', 0.1, 0);
    this.playTone(480, 0.12, 'sine', 0.08, 0.09);
  }

  public playHint() {
    this.playTone(659.25, 0.14, 'sine', 0.14, 0);
    this.playTone(987.77, 0.22, 'triangle', 0.15, 0.06);
    this.vibrate(14);
  }

  public playCoinClaim() {
    this.playTone(880, 0.12, 'sine', 0.14, 0);
    this.playTone(1174.66, 0.16, 'sine', 0.15, 0.06);
    this.playTone(1567.98, 0.25, 'triangle', 0.15, 0.12);
    this.vibrate(16);
  }

  public playLevelComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.26, idx === notes.length - 1 ? 'triangle' : 'sine', 0.16, idx * 0.08);
    });
    this.vibrate([20, 40, 25, 40, 40]);
  }
}

export const soundEngine = new SoundEngine();
