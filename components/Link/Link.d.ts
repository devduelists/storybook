import { AnchorHTMLAttributes, ReactNode, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
export declare const linkVariants: (props?: ({
    variant?: "nav" | "inline" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /**
     * `inline`: underlined, in the surrounding type. `nav`: mono 14px, underlined on hover and for the current page.
     * @default "inline"
     */
    variant?: NonNullable<VariantProps<typeof linkVariants>["variant"]>;
    /** Where it goes. */
    href: string;
    /**
     * Opens in a new tab and tells screen readers so.
     * @default false
     */
    external?: boolean;
    /**
     * Marks the nav item for the page you are on (aria-current="page").
     * @default false
     */
    current?: boolean;
    /** Where it goes, in words: never "Click here". */
    children: ReactNode;
    /** Forwarded to the `<a>`. */
    ref?: Ref<HTMLAnchorElement>;
}
/**
 * A text link, inline in prose or as a mono navigation item.
 * @example
 * ```tsx
 * <Link href="/rooms" variant="nav" current>Rooms</Link>
 * ```
 */
export declare function Link({ variant, external, current, className, children, ref, ...rest }: LinkProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
