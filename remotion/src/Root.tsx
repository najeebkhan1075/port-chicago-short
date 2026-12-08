import React from "react";
import { Composition } from "remotion";
import { PortChicagoShort, PORTCHICAGO_FRAMES } from "./videos/portchicago/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PortChicagoShort" component={PortChicagoShort} durationInFrames={PORTCHICAGO_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
