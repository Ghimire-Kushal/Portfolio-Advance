declare module 'gsap/SplitText' {
  class SplitText {
    readonly chars: Element[];
    readonly lines: Element[];
    readonly words: Element[];
    readonly masks: Element[];
    readonly elements: Element[];
    readonly isSplit: boolean;

    constructor(target: string | Element | Element[], vars?: Record<string, unknown>);

    static create(
      target: string | Element | Element[],
      vars?: Record<string, unknown>
    ): SplitText;

    split(vars?: Record<string, unknown>): void;
    revert(): void;
  }

  export { SplitText };
  export default SplitText;
}
