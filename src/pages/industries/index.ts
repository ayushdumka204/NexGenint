import type { ComponentType } from "react";
import FMCGPage from "./FMCG";
import HealthcarePage from "./Healthcare";
import AutomobilePage from "./Automobile";
import BFSIPage from "./BFSI";
import RetailEcommercePage from "./RetailEcommerce";
import TechnologyPage from "./Technology";
import ConsumerDurablesPage from "./ConsumerDurables";
import EducationPage from "./Education";
import ManufacturingB2BPage from "./ManufacturingB2B";
import AgriculturePage from "./Agriculture";
import RealEstatePage from "./RealEstate";
import HospitalityPage from "./Hospitality";
import PublicSectorPage from "./PublicSector";

export const industryPageRegistry: Record<string, ComponentType> = {
  "fmcg-market-research": FMCGPage,
  "healthcare-market-research": HealthcarePage,
  "automobile-market-research": AutomobilePage,
  "bfsi-market-research": BFSIPage,
  "retail-ecommerce-market-research": RetailEcommercePage,
  "technology-market-research": TechnologyPage,
  "consumer-durables-research": ConsumerDurablesPage,
  "education-research": EducationPage,
  "manufacturing-research": ManufacturingB2BPage,
  "agriculture-research": AgriculturePage,
  "real-estate-research": RealEstatePage,
  "hospitality-research": HospitalityPage,
  "public-sector-research": PublicSectorPage,
};
