import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
import { ImageSource } from '../../utils/image';
export declare const emptyStateVariants: (props?: ({
    variant?: "compact" | "plain" | "panel" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
declare const HEADINGS: {
    readonly 2: "h2";
    readonly 3: "h3";
    readonly 4: "h4";
};
export interface EmptyStateProps {
    /** A short sentence with a full stop. */
    title: ReactNode;
    /** Why it is empty and what to do next. */
    children?: ReactNode;
    /** One Button or Link. */
    action?: ReactNode;
    /** A character picture: the URL of a `-ui.webp` file, or an `<img />` or `<Character />`. */
    media?: ImageSource;
    /**
     * Alt text for a URL `media`. An element brings its own.
     * @default ""
     */
    mediaAlt?: string;
    /**
     * `plain`: text and one action. `panel`: the character on a bordered surface beside the text. `compact`: a small character beside the text, straight on the ground.
     * @default "plain"
     */
    variant?: NonNullable<VariantProps<typeof emptyStateVariants>["variant"]>;
    /** Flips the pairing inside: `light` makes the ivory panel. */
    theme?: "light" | "dark";
    /**
     * Heading level for `title`.
     * @default 2
     */
    headingLevel?: keyof typeof HEADINGS;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * Nothing to show, said in words, with the way forward.
 * @example
 * ```tsx
 * <EmptyState title="No rooms yet." action={<Button>Open a room</Button>}>
 *   Open one and share its code.
 * </EmptyState>
 * ```
 */
export declare function EmptyState({ title, children, action, media, mediaAlt, variant, theme, headingLevel, className, }: EmptyStateProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
