import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export interface ProgressProps {
    /** A sentence with the next step, shown when the work stops. */
    error?: ReactNode;
    /** What is running: "Importing cards". */
    label: ReactNode;
    /** Done so far. With `max`, draws the bar; without, the work reads as text only. */
    value?: number;
    /** The total. Without it, no bar is drawn. */
    max?: number;
    /** Mono detail on the right: "4,210 / 13,060 cards". */
    detail?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * A labelled bar for work with a known size; text only when the size is unknown. No spinner.
 * @example
 * ```tsx
 * <Progress label="Importing cards" value={4210} max={13060} detail="4,210 / 13,060 cards" />
 * ```
 */
export declare function Progress({ error, label, value, max, detail, className }: ProgressProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
