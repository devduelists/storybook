import { VariantProps } from 'class-variance-authority';
import { ImageSource } from '../../utils/image';
/** The size of one seat: 14 x 20px, or 28 x 40px to lead a room. */
export declare const seatMarkVariants: (props?: ({
    size?: "md" | "lg" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export declare const seatsVariants: (props?: ({
    size?: "md" | "lg" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface SeatMarkProps {
    /**
     * `md` (one box) or `lg` (twice the size, to lead a room row).
     * @default "md"
     */
    size?: NonNullable<VariantProps<typeof seatMarkVariants>["size"]>;
    /**
     * A taken seat is filled; a free one is outlined.
     * @default false
     */
    filled?: boolean;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One stepped seat. Decorative: say the fact in words beside it.
 * @example
 * ```tsx
 * <SeatMark filled />
 * ```
 */
export declare function SeatMark({ filled, size, className }: SeatMarkProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export interface SeatsProps {
    /**
     * `lg` (28 x 40px) leads a room row.
     * @default "md"
     */
    size?: "md" | "lg";
    /** Pictures for the taken seats, in seat order: URLs of the `-ui.webp` files, or `<img />` or `<Character />` elements. */
    avatars?: ImageSource[];
    /** Seats taken. */
    taken: number;
    /**
     * Seats in all.
     * @default 2
     */
    total?: number;
    /**
     * Hide the visible "1/2" when the count is shown elsewhere; screen readers still hear it.
     * @default false
     */
    hideCount?: boolean;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * The stepped seat marks with the count written beside them.
 * @example
 * ```tsx
 * <Seats taken={1} total={2} />
 * ```
 */
export declare function Seats({ size, avatars, taken, total, hideCount, className, }: SeatsProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
