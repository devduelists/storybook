import { ReactEventHandler, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export interface DisclosureProps {
    /** Names the group of settings. */
    label: ReactNode;
    /** The current values as a sentence. A closed group must never hide what will be sent. */
    summary?: ReactNode;
    /** Controlled open state. Open it when a field inside has an error. */
    open?: boolean;
    /**
     * Starting state when uncontrolled.
     * @default false
     */
    defaultOpen?: boolean;
    /**
     * The toggle's word while closed.
     * @default "Change"
     */
    openLabel?: string;
    /**
     * The toggle's word while open.
     * @default "Hide"
     */
    closeLabel?: string;
    /** The native `toggle` event of the `<details>`. */
    onToggle?: ReactEventHandler<HTMLDetailsElement>;
    /** The fields inside. */
    children?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * A group of settings that starts closed and shows its current values in one line.
 * @example
 * ```tsx
 * <Disclosure label="Rules" summary="Best of three, 40 cards">
 *   <Select label="Format" options={formats} />
 * </Disclosure>
 * ```
 */
export declare function Disclosure({ label, summary, open: openProp, defaultOpen, openLabel, closeLabel, onToggle, children, className, }: DisclosureProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
