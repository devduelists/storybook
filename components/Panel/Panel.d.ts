import { ElementType, HTMLAttributes, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
export declare const panelVariants: (props?: ({
    variant?: "solid" | "silver" | "outline" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
declare const HEADINGS: {
    readonly 2: "h2";
    readonly 3: "h3";
    readonly 4: "h4";
    readonly 5: "h5";
    readonly 6: "h6";
};
export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    /**
     * `outline`: a hairline in `text` on ground. `solid`: the inverse of ground. `silver`: Patch's card colour with ink text. Buttons inside invert with a solid or silver panel.
     * @default "outline"
     */
    variant?: NonNullable<VariantProps<typeof panelVariants>["variant"]>;
    /**
     * Element to render; use `article` or `section` where it fits.
     * @default "div"
     */
    as?: ElementType;
    /** A mono line above the title: a handle, a date, a game. */
    eyebrow?: ReactNode;
    /** The panel's heading. */
    title?: ReactNode;
    /**
     * Heading level for `title`.
     * @default 3
     */
    headingLevel?: keyof typeof HEADINGS;
    /** Actions or tags along the bottom. */
    footer?: ReactNode;
    /** The body. */
    children?: ReactNode;
}
/**
 * A square panel grouping related content: outlined, solid or silver, never outlined and solid at once.
 * @example
 * ```tsx
 * <Panel variant="silver" eyebrow="@kaiba" title="Blue-Eyes" footer={<Tag>deck</Tag>}>
 *   40 cards, 3 extra.
 * </Panel>
 * ```
 */
export declare function Panel({ variant, as: Root, eyebrow, title, headingLevel, footer, className, children, ...rest }: PanelProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
