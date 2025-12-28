export class Coucourde {
  private setting: number;
  constructor(setting: number) {
    this.setting = setting;
  }

  doTheDoodoo(a: number) {
    return a + this.setting;
  }
}
