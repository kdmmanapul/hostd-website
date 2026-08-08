import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import type { StructureResolver } from "sanity/structure";

// Both documents are singletons — there is only ever one homepage and one set
// of site settings. Fixing their document IDs here means the client clicks
// straight into an editor instead of a list, and never has to wonder which
// document is the live one.
export const SINGLETONS = [
  { id: "homePage", type: "homePage", title: "Homepage", icon: HomeIcon },
  { id: "siteSettings", type: "siteSettings", title: "Site Settings", icon: CogIcon },
] as const;

export const SINGLETON_TYPES = new Set<string>(SINGLETONS.map((singleton) => singleton.type));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Hostd website")
    .items(
      SINGLETONS.map((singleton) =>
        S.listItem()
          .title(singleton.title)
          .id(singleton.id)
          .icon(singleton.icon)
          .child(S.document().schemaType(singleton.type).documentId(singleton.id).title(singleton.title)),
      ),
    );
