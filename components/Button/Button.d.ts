import { ButtonHTMLAttributes, ReactNode, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
export declare const buttonVariants: (props?: ({
    variant?: "accent" | "danger" | "warning" | "info" | "success" | "fail" | "primary" | "secondary" | null | undefined;
    size?: "md" | "sm" | "xs" | "lg" | null | undefined;
    surface?: "ground" | "solid" | "silver" | null | undefined;
    fullWidth?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
type ButtonVariants = VariantProps<typeof buttonVariants>;
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    /**
     * The face. `primary` fills in `text`; `secondary` outlines; `accent` is the one lime call to action
     * on a screen; `danger` fills red for what cannot be undone. The tones: `success` fills like primary,
     * `info` outlines like secondary, `warning` takes the amber fill, `fail` the danger outline (a retry).
     * On a solid or silver Panel the button inverts with it.
     * @default "primary"
     */
    variant?: NonNullable<ButtonVariants["variant"]>;
    /**
     * Height and type size: `xs` and `sm` for dense rows (they grow to the touch minimum on touch
     * screens), `md` for forms, `lg` for the one action of a screen or an ActionBar.
     * @default "md"
     */
    size?: NonNullable<ButtonVariants["size"]>;
    /** Turns the button into a link styled as a button. Ignored while disabled or loading. */
    href?: string;
    /**
     * Native button type.
     * @default "button"
     */
    type?: "button" | "submit" | "reset";
    /**
     * Disables the button and shows `loadingLabel` in place of the label, which breathes while it waits.
     * @default false
     */
    loading?: boolean;
    /** What is happening, usually the same verb: `Save deck` becomes `Saving…`. */
    loadingLabel?: ReactNode;
    /**
     * Stretch to the container's width.
     * @default false
     */
    fullWidth?: boolean;
    /** The label: a verb, sentence case, no trailing punctuation. */
    children: ReactNode;
    /** Forwarded to the `<button>`, or to the `<a>` when `href` is set. */
    ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
}
/**
 * One action. Renders an `<a>` when `href` is given, else a `<button>`.
 * @example
 * ```tsx
 * <Button variant="accent" onClick={save}>Save deck</Button>
 * <Button href="/rooms" variant="secondary">See rooms</Button>
 * ```
 */
export declare function Button({ variant, size, href, type, loading, loadingLabel, fullWidth, disabled, className, children, ref, ...rest }: ButtonProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
