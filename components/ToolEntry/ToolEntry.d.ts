import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export interface ToolEntryProps {
    /** The tool's name. */
    name: ReactNode;
    /** The builder, a handle or a name. Every tool credits its builder. */
    author: ReactNode;
    /** Where the tool lives: makes the name a link. */
    href?: string;
    /** Tags for the game, the language, the kind of tool. */
    tags?: ReactNode;
    /** One action: `Open` or `See the code`. */
    action?: ReactNode;
    /**
     * Element to render: with `li`, put entries in a `<ul>`.
     * @default "li"
     */
    as?: "li" | "div";
    /** What the tool does for the person, in one sentence. */
    children?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One tool in the directory, with its builder.
 * @example
 * ```tsx
 * <ul>
 *   <ToolEntry name="Deck diff" author="@yugi" href="https://example.com" tags={<Tag>CLI</Tag>}>
 *     Shows what changed between two decks.
 *   </ToolEntry>
 * </ul>
 * ```
 */
export declare function ToolEntry({ name, author, href, tags, action, as: Root, children, className, }: ToolEntryProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
