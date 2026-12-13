import { CardFaceRecord, CardStrings } from './cardData';
export interface CardFaceProps {
    /** The card as the server sends it. The face works out its frame, icons, stars and text from it. */
    card: CardFaceRecord;
    /** The art window: one URL, or several tried in order. None loading shows the placeholder. */
    art: string | string[];
    /**
     * A picture of the whole card, for an overframe card. It is loaded only when the card has the overframe
     * flag, and covers the frame only if it loads with the card's shape. Pass it for every card.
     */
    fullArt?: string;
    /** The names from the server's strings file. Without them, English names are used. */
    strings?: CardStrings;
    /**
     * `full` (default) draws everything. `thumb` is for lists and grids: it leaves out the type line,
     * the text box and the pendulum text, so no text is measured to fit.
     * @default "full"
     */
    variant?: "full" | "thumb";
    /** Width in pixels. Without it the card fills its container. The height follows: 813 to 1185. */
    width?: number;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * A card drawn from parts: frame, art, name, attribute, stars, text, ATK/DEF, link arrows and
 * pendulum scales. One set of rules draws any size. Its pictures and fonts ship with the package.
 * @example
 * ```tsx
 * <CardFace card={card} art={artUrl} width={240} />
 * ```
 */
export declare function CardFace({ card, art: artProp, fullArt: fullArtProp, strings, variant, width, className, }: CardFaceProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
