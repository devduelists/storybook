import { ElementType, HTMLAttributes, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export declare const listRowVariants: (props?: ({
    muted?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface ListRowProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    /** Something before the text, such as large Seats. */
    lead?: ReactNode;
    /** A third line for what the server said about this row. */
    note?: ReactNode;
    /**
     * Gives the action a fixed column (`row-action-w`).
     * @default false
     */
    fixedAction?: boolean;
    /** The row's name. */
    title: ReactNode;
    /** Mono line under the title: host, Seats, status. */
    meta?: ReactNode;
    /** A Button or Link on the right. */
    action?: ReactNode;
    /**
     * Dims the row for items that cannot be acted on (full, in duel).
     * @default false
     */
    muted?: boolean;
    /**
     * Element to render: with `li`, wrap rows in a `<ul>`.
     * @default "li"
     */
    as?: ElementType;
}
/**
 * One row of a list: title, mono meta, action on the right.
 * @example
 * ```tsx
 * <ul>
 *   <ListRow title="Friday locals" meta="kaiba · 1/2" action={<Button size="sm">Join</Button>} />
 * </ul>
 * ```
 */
export declare function ListRow({ as: Root, lead, title, meta, note, action, muted, fixedAction, className, children, ...rest }: ListRowProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
