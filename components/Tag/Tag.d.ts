import { HTMLAttributes, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
export declare const tagVariants: (props?: ({
    variant?: "danger" | "warning" | "solid" | "silver" | "info" | "success" | "fail" | "lime" | "yellow" | "neutral" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
    /**
     * `neutral`: outlined in text, for topics and languages. `silver`: a kind of thing (tool, deck, recap).
     * `lime` and `yellow`: Loop's and Patch's accents, with an ink contour. `solid`: a finished state.
     * The tones read like Banner and Toast: `info`, `warning` and `fail` outline; `success` and `danger` fill.
     * @default "neutral"
     */
    variant?: NonNullable<VariantProps<typeof tagVariants>["variant"]>;
    /** One to three words. */
    children: ReactNode;
}
/**
 * A short static label in mono. Not a button, not a filter.
 * @example
 * ```tsx
 * <Tag variant="lime">TypeScript</Tag>
 * ```
 */
export declare function Tag({ variant, className, children, ...rest }: TagProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
