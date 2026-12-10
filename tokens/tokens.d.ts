/** Token names, for documentation and for code that needs to list them. Values live in tokens.css. */
export declare const brandColors: readonly ["dd-charcoal", "dd-ivory", "dd-silver", "dd-lime", "dd-yellow", "dd-ink", "dd-graphite"];
export declare const roleColors: readonly ["ground", "text", "text-muted", "rule-soft", "focus", "danger", "warning", "on-warning", "scrim", "surface-alt", "on-surface-alt", "surface-inset", "on-surface-inset", "accent", "accent-alt", "on-accent"];
export declare const spacing: readonly [4, 6, 8, 12, 16, 20, 24, 28, 40, 48, 70];
export declare const typeStyles: readonly ["display", "headline", "lead", "title", "heading", "body", "small", "mono", "dense", "caption", "stat"];
export type BrandColor = (typeof brandColors)[number];
export type RoleColor = (typeof roleColors)[number];
export type SpaceStep = (typeof spacing)[number];
export type TypeStyle = (typeof typeStyles)[number];
export type Theme = "dark" | "light";
