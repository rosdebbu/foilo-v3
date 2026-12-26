"use client";

import { InteractiveCfdPreview } from "@/components/InteractiveCfdPreview";
import {
  AgroTechSim,
  FoamTwinSim,
  GeoHarmonixSim,
  OpenZessSim,
  ShoreSenseSim,
} from "@/components/InteractiveProjectSimulations";

interface ProjectPreviewProps {
  projectId: string;
}

export function ProjectPreview({ projectId }: ProjectPreviewProps) {
  switch (projectId) {
    case "openzess-studio":
      return <InteractiveCfdPreview />;
    case "geoharmonix":
      return <GeoHarmonixSim />;
    case "openzess":
      return <OpenZessSim />;
    case "agrotech-ml":
      return <AgroTechSim />;
    case "shoresense":
      return <ShoreSenseSim />;
    case "foamtwin":
    default:
      return <FoamTwinSim />;
  }
}
