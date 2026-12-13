import { ImgHTMLAttributes, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
declare const LOGOS: {
    readonly wordmark: {
        readonly light: string;
        readonly dark: string;
        readonly alt: "Dev Duelists";
        readonly width: "ds:w-[240px]";
        readonly minWidth: 180;
    };
    readonly mark: {
        readonly light: string;
        readonly dark: string;
        readonly alt: "Dev Duelists";
        readonly width: "ds:w-[48px]";
        readonly minWidth: 19;
    };
    readonly "notch-corner": {
        readonly file: string;
        readonly alt: "";
        readonly width: "ds:w-[40px]";
        readonly minWidth: 40;
    };
    readonly "notch-seat": {
        readonly file: string;
        readonly alt: "";
        readonly width: "ds:w-[14px]";
        readonly minWidth: 14;
    };
};
type Logos = typeof LOGOS;
export type LogoVariant = keyof Logos;
/** Which brand file to draw. */
export type LogoPicture = {
    /** `wordmark` (the full name) or `mark` (the DD mark, also the app icon and favicon). */
    variant: "wordmark" | "mark";
    /**
     * The ground it sits on: Charcoal ink on `light`, Ivory ink on `dark`.
     * @default "dark"
     */
    ground?: "light" | "dark";
} | {
    /** A notch mark: `notch-corner` (lime) or `notch-seat` (ivory). Each has one colour, so no ground. */
    variant: "notch-corner" | "notch-seat";
    ground?: never;
};
export type LogoProps = LogoPicture & Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
    /**
     * "Dev Duelists" for the wordmark and the DD mark; empty for notch marks, which decorate.
     * Pass `""` when a text name sits beside the logo.
     */
    alt?: string;
    /** Forwarded to the `<img>`. */
    ref?: Ref<HTMLImageElement>;
};
/** The URL of a brand file, for a prop that wants a string (a favicon link, AppHeader's `logo`). */
export declare function logoSrc({ variant, ground }: LogoPicture): string;
/**
 * A Dev Duelists logo or brand mark as an image, in the ink that suits its ground.
 * Never recoloured, stretched or redrawn; size it by width and the height follows.
 * @example
 * ```tsx
 * <Logo variant="wordmark" ground="dark" />
 * <Logo variant="mark" ground="light" className="ds:w-[48px]" />
 * ```
 */
export declare function Logo({ variant, ground, alt, className, style, ref, ...rest }: LogoProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
