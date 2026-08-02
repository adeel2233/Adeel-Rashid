// Sound effects disabled per user request
class SoundManager {
  public enabled: boolean = false;
  public toggleSound(): boolean {
    return false;
  }
  public playHover() {}
  public playClick() {}
  public playChime() {}
}

export const soundFx = new SoundManager();

