import { StatusChipPresentation, type StatusChipPresentationProps, type StatusChipPresentationSentiment, } from "asana/web/ui/chip/status_chip_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export const supportedSentiments: readonly StatusChipSentiment[] = [
    "default",
    "success",
    "warning",
    "danger",
    "selected",
    "success-strong",
] as const;
export type StatusChipSentiment = Exclude<StatusChipPresentationSentiment, "beta-strong">;
export interface StatusChipProps extends Omit<StatusChipPresentationProps, "sentiment" | "isInteractive"> {
    sentiment?: StatusChipSentiment;
}
export const StatusChip: React.FC<StatusChipProps> = ({ sentiment = "default", ...presentationProps }: StatusChipProps) => {
    return (<StatusChipPresentation {...presentationProps} className={withHighlightSol(presentationProps.className ?? "")} sentiment={sentiment}/>);
};
StatusChip.displayName = "StatusChip";
