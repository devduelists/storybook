import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export declare const actionBarClasses: string;
export interface ActionBarProps {
    /** A `Banner size="sm"` about the action, shown above it. */
    message?: ReactNode;
    /** The one Button, `size="lg"`. */
    children: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * The one action pinned to the bottom of a phone screen. Its height is --actionbar-h;
 * give what scrolls behind it room with `ds:actionbar-room`.
 * @example
 * ```tsx
 * <ActionBar message={<Banner size="sm">One seat left.</Banner>}>
 *   <Button size="lg" fullWidth>Take a seat</Button>
 * </ActionBar>
 * ```
 */
export declare function ActionBar({ message, children, className }: ActionBarProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
