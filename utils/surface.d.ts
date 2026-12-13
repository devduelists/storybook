/**
 * The ground a component sits on. Panels and banners that invert or fill set it,
 * so the Buttons inside keep their contrast without knowing who their parent is.
 */
export type Surface = "ground" | "solid" | "silver";
export declare const SurfaceContext: import('../../node_modules/.pnpm/react@19.3.1/node_modules/react').Context<Surface>;
export declare function useSurface(): Surface;
