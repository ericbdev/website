import type { ComponentType } from "react";

import { BrewMap } from "./BrewMap";
import { EricbdevCom } from "./EricbdevCom";
import { ReactMonolith } from "./ReactMonolith";
import { ServiceTemplate } from "./ServiceTemplate";
import { TopicModel } from "./TopicModel";

/** A case study's figure; its title and description come from the profile. */
export type FigureProps = { id: string; title: string; desc: string };

/** Figures by project slug. A case study without one renders no figure. */
export const figures: Record<string, ComponentType<FigureProps>> = {
  "topic-model": TopicModel,
  "react-monolith": ReactMonolith,
  "service-template": ServiceTemplate,
  "brew-map": BrewMap,
  "ericbdev-com": EricbdevCom,
};
