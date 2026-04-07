import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { IconProps } from "asana/web/ui/icons/icon";
import type { MiniIconProps } from "asana/web/ui/icons/mini_icon";
import { QuestionMarkCircleMiniIcon } from "asana/web/ui/icons/question_mark_circle_mini_icon";
import { InaccessibleHoverAnchor, Align, Side, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export { Align, Side };
export interface IconTooltipAnchorProps {
    className?: string;
    icon?: React.ReactElement<IconProps | MiniIconProps>;
    contents: string;
    layerAlign?: Exclude<Align, Align.Stretch>;
    layerSide?: Side;
    services: UiServiceSet;
    onShow?: () => void;
}
export const IconTooltipAnchor: React.FC<IconTooltipAnchorProps> = (props: IconTooltipAnchorProps) => {
    const icon = props.icon || (<QuestionMarkCircleMiniIcon className="IconTooltipAnchor-questionMarkCircleIcon"/>);
    return (<InaccessibleHoverAnchor anchorRef={null} layer={<Tooltip services={props.services} children={<div>{props.contents}</div>}/>} align={props.layerAlign} side={props.layerSide} services={props.services} onShow={props.onShow}>
            {React.cloneElement(icon, {
            className: withHighlightSol(cx("IconTooltipAnchor", icon.props.className, props.className), { type: "deprecated" }),
        })}
        </InaccessibleHoverAnchor>);
};
IconTooltipAnchor.displayName = "IconTooltipAnchor";
