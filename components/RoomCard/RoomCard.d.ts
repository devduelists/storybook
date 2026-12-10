import { HTMLAttributes, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
import { ImageSource } from '../../utils/image';
export declare const roomCardVariants: (props?: ({
    layout?: "row" | "card" | null | undefined;
    state?: "closed" | "open" | "skeleton" | null | undefined;
    noted?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface RoomCardProps {
    /** The room's name. */
    name: ReactNode;
    /** Who opened it. */
    host: ReactNode;
    /** Seats taken: 0 to `total`. */
    taken: number;
    /**
     * Seats in all.
     * @default 2
     */
    total?: number;
    /**
     * `open` takes players, `full` has no seat left, `duel` is playing.
     * @default "open"
     */
    status?: "open" | "full" | "duel";
    /** Pictures for the taken seats, in seat order: URLs of the `-ui.webp` files, or `<img />` or `<Character />` elements. */
    avatars?: ImageSource[];
    /** What the server said about this room; replaces the action. */
    note?: ReactNode;
    /**
     * Waiting on the server after a join: the action shows `loadingLabel`.
     * @default false
     */
    joining?: boolean;
    /** Disables the action. */
    disabled?: boolean;
    /** Called when the player takes a seat. */
    onJoin?: () => void;
    /**
     * `card` for grids; `row` is the compact form for phones.
     * @default "card"
     */
    layout?: "card" | "row";
    /**
     * Draws the empty shape while rooms load.
     * @default false
     */
    skeleton?: boolean;
    /**
     * The action's word.
     * @default "Take a seat"
     */
    actionLabel?: string;
    /**
     * The action's word while joining.
     * @default "Joining…"
     */
    loadingLabel?: string;
    /**
     * Said in place of the action when the room is full.
     * @default "Full"
     */
    fullLabel?: string;
    /**
     * Said in place of the action while a duel is on.
     * @default "In a duel"
     */
    duelLabel?: string;
    /**
     * Element to render: with `li`, put cards in a `RoomGrid`.
     * @default "li"
     */
    as?: "li" | "div";
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One room as a duel table: two seats, the room, its host, then the action or the reason there is none.
 * @example
 * ```tsx
 * <RoomGrid>
 *   <RoomCard name="Friday locals" host="kaiba" taken={1} onJoin={join} />
 * </RoomGrid>
 * ```
 */
export declare function RoomCard({ name, host, taken, total, status, avatars, note, joining, disabled, onJoin, layout, skeleton, actionLabel, loadingLabel, fullLabel, duelLabel, as: Root, className, }: RoomCardProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export declare const roomGridVariants: (props?: ({
    variant?: "cards" | "rows" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface RoomGridProps extends HTMLAttributes<HTMLUListElement> {
    /**
     * `cards`: as many columns as fit, never narrower than 280px. `rows`: one compact row per room, for phones; pair with `layout="row"` cards.
     * @default "cards"
     */
    variant?: NonNullable<VariantProps<typeof roomGridVariants>["variant"]>;
    /** RoomCards. */
    children?: ReactNode;
}
/**
 * The list that holds RoomCards: a grid of cards, or a column of rows on phones.
 * @example
 * ```tsx
 * <RoomGrid variant="rows">
 *   <RoomCard name="Friday locals" host="kaiba" taken={1} layout="row" />
 * </RoomGrid>
 * ```
 */
export declare function RoomGrid({ variant, className, children, ...rest }: RoomGridProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
