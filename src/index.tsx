import React from "react";
import { Composition, registerRoot } from "remotion";
import { MASTER_VIDEO } from "@winplaybox/video-core/core";
import { BreakingDeskComposition, BreakingDeskSchema, breakingDeskDuration } from "@winplaybox/style-kinetic-explainer";
import { CHANNEL, resolve } from "./channel";

const demo = resolve(1);
const Root: React.FC = () => (
  <Composition
    id={CHANNEL.composition}
    component={BreakingDeskComposition}
    schema={BreakingDeskSchema}
    width={MASTER_VIDEO.width}
    height={MASTER_VIDEO.height}
    fps={MASTER_VIDEO.fps}
    durationInFrames={breakingDeskDuration(demo)}
    defaultProps={demo}
    calculateMetadata={({ props }) => ({ durationInFrames: breakingDeskDuration(props) })}
  />
);
registerRoot(Root);
