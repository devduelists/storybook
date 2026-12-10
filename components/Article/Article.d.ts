import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
declare const HEADINGS: {
    readonly 1: "h1";
    readonly 2: "h2";
};
export interface ArticleProps {
    /** The article's heading. */
    title: ReactNode;
    /** Kind, reading time, author: the builder is always credited. */
    eyebrow?: ReactNode;
    /** One opening statement. */
    lead?: ReactNode;
    /** The next step. */
    footer?: ReactNode;
    /**
     * Heading level for `title`.
     * @default 1
     */
    headingLevel?: keyof typeof HEADINGS;
    /** The text, in paragraphs. */
    children?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One reading column: where it is from, the title, an opening statement, then the text.
 * @example
 * ```tsx
 * <Article eyebrow="Guide · 4 min" title="Reading a chain." lead="Last in, first out.">
 *   <p>…</p>
 * </Article>
 * ```
 */
export declare function Article({ title, eyebrow, lead, footer, headingLevel, children, className, }: ArticleProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
