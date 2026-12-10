import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
type StepState = "todo" | "current" | "done";
export interface LessonStepProps {
    /** What the step teaches, in a few words. */
    title: ReactNode;
    /** The step's position, written before the title. */
    number?: number;
    /**
     * `todo`, `current` (the step you are on) or `done`.
     * @default "todo"
     */
    state?: StepState;
    /**
     * The word for a finished step.
     * @default "Done"
     */
    doneLabel?: string;
    /**
     * The word for the step you are on.
     * @default "You are here"
     */
    currentLabel?: string;
    /** One action, on the current step only. */
    action?: ReactNode;
    /**
     * Element to render: with `li`, put steps in an `<ol>`.
     * @default "li"
     */
    as?: "li" | "div";
    /** A short description. */
    children?: ReactNode;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One step of a lesson. The seat mark fills when the step is done; the state is also written.
 * @example
 * ```tsx
 * <ol>
 *   <LessonStep number={1} title="Draw your hand" state="done" />
 *   <LessonStep number={2} title="Summon" state="current" />
 * </ol>
 * ```
 */
export declare function LessonStep({ title, number, state, doneLabel, currentLabel, action, as: Root, children, className, }: LessonStepProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
