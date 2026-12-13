import { ComponentShowcaseItem } from "@/components/component-docs/component-showcases";
import BackButton from "@/components/tools/back-button";
import { ROUTES } from "@/constants/config";
import { getComponentDocs } from "@/lib/documents";

const Page = async () => {
  const docs = await getComponentDocs();
  return (
    <>
      <BackButton label="Components" url={ROUTES.COMPONENTS.url} />
      <div className="relative py-4 -mx-1">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {docs.map((doc) => (
            <ComponentShowcaseItem
              key={doc.slug}
              slug={doc.slug}
              name={doc.metadata.title}
              description={doc.metadata.description}
              pinned={doc.metadata.pinned}
              url={`${ROUTES.COMPONENTS.url}/${doc.slug}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Page;
