import type { StructureResolver } from "sanity/structure";

/** Single-copy documents. They cannot be created or duplicated from the generic list. */
export const singletonTypes = ["siteSettings", "homePage", "servicesPage", "studioPage", "workPage", "shopifyWorkPage", "contactPage"] as const;

const single = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title));

/** A project list that opens each item as a `project` document. */
const projectList = (S: Parameters<StructureResolver>[0], title: string, filter: string, ordered = true) => {
  const list = S.documentList()
    .title(title)
    .schemaType("project")
    .apiVersion("2026-11-01")
    .filter(filter)
    .child((id) => S.document().documentId(id).schemaType("project"));
  return ordered ? list.defaultOrdering([{ field: "order", direction: "asc" }]) : list;
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Imagyn Studios")
    .items([
      single(S, "siteSettings", "Site settings"),
      S.divider(),
      single(S, "homePage", "Home page"),
      single(S, "servicesPage", "Services page"),
      single(S, "workPage", "Work page"),
      single(S, "shopifyWorkPage", "Shopify work page"),
      single(S, "contactPage", "Contact page"),
      single(S, "studioPage", "Studio page"),
      S.divider(),
      S.documentTypeListItem("pillar").title("Services"),
      S.listItem()
        .title("Legal pages")
        .child(
          S.documentList()
            .title("Legal pages")
            .schemaType("legalPage")
            .apiVersion("2026-11-01")
            .filter('_type == "legalPage"')
            .child((id) => S.document().documentId(id).schemaType("legalPage")),
        ),
      S.documentTypeListItem("product").title("Products"),
      S.divider(),
      S.listItem()
        .title("Projects")
        .child(
          S.list()
            .title("Projects")
            .items([
              S.listItem().title("Branding & design (/work)").id("brandingDesignWork").child(projectList(S, "Branding & design", '_type == "project" && pillar == "branding-design"')),
              S.listItem().title("Shopify & commerce").id("shopifyCommerce").child(projectList(S, "Shopify & commerce", '_type == "project" && pillar == "shopify-commerce"')),
              S.listItem().title("AI & digital products").id("aiDigitalProducts").child(projectList(S, "AI & digital products", '_type == "project" && pillar == "ai-digital-products"', false)),
              S.listItem().title("All projects").child(S.documentTypeList("project").title("All projects")),
            ]),
        ),
    ]);
