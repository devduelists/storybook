import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/** One column of a Table. */
export interface TableColumn {
    /** Names the column; each row's `cells` use it. */
    key: string;
    /** Visible column name. An action column has none: give it `srLabel`. */
    label?: ReactNode;
    /** The name screen readers hear when `label` is empty. Defaults to `key`. */
    srLabel?: string;
    /** Fixed width, in %, set on the head so columns never jump. */
    width?: string;
}
/** One row of a Table. */
export interface TableRow {
    /** Stable key for the row. */
    key: string;
    /** The row's content, keyed by column `key`. */
    cells: Record<string, ReactNode>;
    /** A row that cannot be acted on: muted text, and no action. */
    muted?: boolean;
}
export interface TableProps {
    /** The head, left to right. Each row's `cells` are keyed by a column's `key`. */
    columns: TableColumn[];
    /** The body, one entry per row. */
    rows: TableRow[];
    /** Read by screen readers only. */
    caption?: string;
    /**
     * Rows still loading: sets aria-busy.
     * @default false
     */
    busy?: boolean;
    /**
     * Draws this many skeleton rows instead of `rows`, and sets aria-busy.
     * @default 0
     */
    loadingRows?: number;
    /**
     * Fixed layout: widths come from the head, long text wraps.
     * @default true
     */
    fixed?: boolean;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * Rows of facts with at most one action at the end. Below 600px, use ListRow.
 * @example
 * ```tsx
 * <Table
 *   caption="Recent duels"
 *   columns={[{ key: "opponent", label: "Opponent" }]}
 *   rows={[{ key: "1", cells: { opponent: "kaiba" } }]}
 * />
 * ```
 */
export declare function Table({ columns, rows, caption, busy, loadingRows, fixed, className, }: TableProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
