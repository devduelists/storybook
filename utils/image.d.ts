import { ImgHTMLAttributes, ReactElement, Ref } from '../../node_modules/.pnpm/react@19.3.1/node_modules/react';
type ImageElementProps = ImgHTMLAttributes<HTMLImageElement> & Record<string, unknown>;
/** A picture given to a component: a URL, or an element that draws one, such as `<img />` or `<Character />`. */
export type ImageSource = string | ReactElement<ImageElementProps>;
/**
 * What identifies a picture between renders: its URL, the `src` of its element, or else the element's
 * type and plain props (`<Character name="loop" pose="avatar" />`), so two different elements never match.
 */
export declare function imageKey(source: ImageSource | null | undefined): string;
export interface PictureProps extends ImgHTMLAttributes<HTMLImageElement> {
    source: ImageSource;
    ref?: Ref<HTMLImageElement>;
}
/**
 * Draws an ImageSource with the component's own props. A string becomes an `<img>`.
 * An element keeps what it was given: its classes come last, its `alt` and other props win,
 * and its handlers run after the component's.
 */
export declare function Picture({ source, className, onError, onLoad, ...props }: PictureProps): import('../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
