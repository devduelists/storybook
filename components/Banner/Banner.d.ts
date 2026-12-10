import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
import { ToneInput } from '../../utils/tone';
export declare const bannerVariants: (props?: ({
    tone?: "danger" | "warning" | "info" | "success" | "fail" | null | undefined;
    layout?: "page" | "inline" | null | undefined;
    size?: "md" | "sm" | null | undefined;
    stacked?: boolean | null | undefined;
    floating?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface BannerProps extends Omit<VariantProps<typeof bannerVariants>, "size" | "tone"> {
    /**
     * `info`, `success` (solid), `warning` ("Warning:"), `fail` (role alert, "Error:") or `danger` (solid red, "Danger:"). A `title` replaces the prefix. `error` is the old name of `fail`.
     * @default "info"
     */
    tone?: ToneInput;
    /** The message: one or two sentences. */
    children: ReactNode;
    /** Buttons such as Reconnect. */
    actions?: ReactNode;
    /** Shows a Dismiss button. Errors that block the task should not be dismissible. */
    onDismiss?: () => void;
    /**
     * Fixed to the bottom-right corner: a toast. Use for confirmations, never for blocking errors.
     * @default false
     */
    floating?: boolean;
    /**
     * `inline` sits in the flow; `page` runs full width under the header, a rule below only.
     * @default "inline"
     */
    layout?: "inline" | "page";
    /** `sm`: inside a form or an ActionBar. Omit for the full size. */
    size?: "sm";
    /** A heading-size line above the message: "Connection lost." */
    title?: ReactNode;
    /** One character picture on a light tile; hidden on phones. */
    media?: ReactNode;
    /**
     * Forces the phone layout of a `page` banner in a narrow container.
     * @default false
     */
    stacked?: boolean;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * A message across a view, inside a form or, floating, a toast. It fades in; floating, it rises.
 * @example
 * ```tsx
 * <Banner tone="fail" title="Connection lost." actions={<Button size="sm">Reconnect</Button>}>
 *   Your seat is kept for two minutes.
 * </Banner>
 * ```
 */
export declare function Banner({ tone: toneInput, children, actions, onDismiss, floating, layout, size, title, media, stacked, className, }: BannerProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
