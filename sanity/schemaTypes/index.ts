import type { SchemaTypeDefinition } from "sanity";
import { blockTypes } from "./blocks/blocks";
import { project } from "./documents/project";
import { detailRow } from "./objects/detailRow";
import { richImage } from "./objects/richImage";
import { seo } from "./objects/seo";
import { navLink, serviceGroup, titledText } from "./objects/shared";
import { legalPage, legalSection } from "./documents/legalPage";
import { pillar } from "./documents/pillar";
import { product } from "./documents/product";
import { contactPage, homePage, servicesPage, shopifyWorkPage, siteSettings, studioPage, workPage } from "./documents/singletons";

export const schemaTypes: SchemaTypeDefinition[] = [
  project,
  pillar,
  product,
  siteSettings,
  homePage,
  servicesPage,
  studioPage,
  workPage,
  shopifyWorkPage,
  contactPage,
  legalPage,
  legalSection,
  richImage,
  detailRow,
  seo,
  navLink,
  titledText,
  serviceGroup,
  ...blockTypes,
];
