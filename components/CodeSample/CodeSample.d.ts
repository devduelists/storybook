import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/** The card drawn beside the code. */
export interface CodeSampleCard {
    /** The card's name, in semibold. */
    name: ReactNode;
    /** Its type line, in the dense face. */
    type?: ReactNode;
    /** Its text, in the dense face. */
    text?: ReactNode;
    /** ATK and DEF, or any short line at the foot. */
    stats?: ReactNode;
}
export interface CodeSampleProps {
    /** The source, shown as is in mono. */
    code: string;
    /** The system's own drawing of a card. Never publisher artwork. */
    card?: CodeSampleCard;
    /** Names the block for screen readers: `TypeScript` becomes "TypeScript code". */
    language?: string;
    /** Replaces the generated name of the code block. */
    codeLabel?: string;
    /** One sentence that connects the card and the code. */
    children?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * A card from the game beside the code that models it, with one line that connects them.
 * @example
 * ```tsx
 * <CodeSample card={{ name: "Pot of Greed", text: "Draw 2 cards." }} code={source} language="TypeScript">
 *   The effect becomes one function call.
 * </CodeSample>
 * ```
 */
export declare function CodeSample({ code, card, language, codeLabel, children, className, }: CodeSampleProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
