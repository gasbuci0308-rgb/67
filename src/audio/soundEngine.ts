class NoirSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private rainNode: AudioNode | null = null;
  private rainGain: GainNode | null = null;
  private radioInterval: number | null = null;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopRainAmbience();
      this.stopRadioTape();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public startRainAmbience(intensity = 0.045) {
    const ctx = this.ensureContext();
    if (!ctx || this.rainNode) return;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 650;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = intensity;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    this.rainNode = noise;
    this.rainGain = gain;
  }

  public stopRainAmbience() {
    if (this.rainNode) {
      try {
        (this.rainNode as AudioBufferSourceNode).stop();
      } catch {
        // Ignore already stopped
      }
      this.rainNode.disconnect();
      this.rainNode = null;
    }
    if (this.rainGain) {
      this.rainGain.disconnect();
      this.rainGain = null;
    }
  }

  public playClick(freq = 520) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playFlashlightClick() {
    this.playClick(920);
  }

  public playPickup() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.12);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playReload() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playClick(380);
    window.setTimeout(() => this.playClick(640), 170);
    window.setTimeout(() => this.playClick(490), 340);
  }

  public playEmptyClick() {
    this.playClick(190);
  }

  public playKnifeSlash(hit = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.14;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + dur);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    if (hit) {
      const osc = ctx.createOscillator();
      const hitGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now + 0.03);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.13);
      hitGain.gain.setValueAtTime(0.22, now + 0.03);
      hitGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(hitGain);
      hitGain.connect(ctx.destination);
      osc.start(now + 0.03);
      osc.stop(now + 0.14);
    }
  }

  public playShot(weapon: 'pistol' | 'smg' | 'fal' | 'shotgun') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const duration =
      weapon === 'shotgun' ? 0.36 : weapon === 'fal' ? 0.26 : weapon === 'smg' ? 0.11 : 0.17;

    // Noise burst for gunpowder crack
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(
      weapon === 'fal' ? 2800 : weapon === 'shotgun' ? 1400 : 1900,
      now
    );
    filter.frequency.exponentialRampToValueAtTime(180, now + duration);

    const noiseGain = ctx.createGain();
    const vol = weapon === 'fal' ? 0.38 : weapon === 'shotgun' ? 0.44 : weapon === 'smg' ? 0.22 : 0.28;
    noiseGain.gain.setValueAtTime(vol, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // Low body punch
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = weapon === 'shotgun' ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(
      weapon === 'shotgun' ? 110 : weapon === 'fal' ? 160 : weapon === 'smg' ? 210 : 185,
      now
    );
    osc.frequency.exponentialRampToValueAtTime(34, now + duration * 0.75);
    oscGain.gain.setValueAtTime(vol * 0.75, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.75);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);

    if (weapon === 'shotgun') {
      window.setTimeout(() => this.playClick(300), 280);
    }
  }

  public playDamageHit() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public playHeartbeat() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const pulse = (offset: number, amp: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(62, now + offset);
      osc.frequency.exponentialRampToValueAtTime(32, now + offset + 0.12);
      gain.gain.setValueAtTime(amp, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.14);
    };
    pulse(0, 0.14);
    pulse(0.18, 0.09);
  }

  public playAlarmBurst() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.linearRampToValueAtTime(510, now + 0.28);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  public playRadioTape(onEnd?: () => void) {
    this.stopRadioTape();
    const ctx = this.ensureContext();
    if (!ctx) {
      if (onEnd) onEnd();
      return;
    }

    // Play a 4.2-second distorted AM radio march & static burst
    const notes = [220, 220, 261.6, 220, 196, 220, 293.6, 261.6];
    let step = 0;

    // Static burst generator
    const staticBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.42), ctx.sampleRate);
    const sData = staticBuf.getChannelData(0);
    for (let i = 0; i < sData.length; i++) {
      sData[i] = (Math.random() * 2 - 1) * 0.18;
    }

    const triggerNote = () => {
      if (this.muted || step >= notes.length) {
        this.stopRadioTape();
        if (onEnd) onEnd();
        return;
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(notes[step] * (0.985 + Math.random() * 0.03), now);

      filter.type = 'bandpass';
      filter.frequency.value = 950;
      filter.Q.value = 3.2;

      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.004, now + 0.42);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.44);

      const staticSrc = ctx.createBufferSource();
      staticSrc.buffer = staticBuf;
      const sGain = ctx.createGain();
      sGain.gain.setValueAtTime(0.035, now);
      staticSrc.connect(filter);
      filter.connect(sGain);
      sGain.connect(ctx.destination);
      staticSrc.start(now);

      step++;
    };

    triggerNote();
    this.radioInterval = window.setInterval(triggerNote, 480);
  }

  public stopRadioTape() {
    if (this.radioInterval !== null) {
      clearInterval(this.radioInterval);
      this.radioInterval = null;
    }
  }
}

export const soundEngine = new NoirSoundEngine();
