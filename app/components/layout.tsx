import ComponentLineNav from "@/components/common/component-line-nav";
import { ROUTES } from "@/constants/config";
import { getComponentDocs } from "@/lib/documents";

export default async function ComponentLayout({
  children,
}: LayoutProps<"/components">) {
  const docs = await getComponentDocs().then((docs) =>
    docs.sort((a, b) => a.metadata.title.localeCompare(b.metadata.title)),
  );

  return (
    <>
      {children}

      <aside
        aria-label="Component documentation"
        className="fixed top-33 left-4 z-50 hidden 2xl:block"
      >
        <ComponentLineNav
          items={docs.map((doc) => ({
            title: doc.metadata.title,
            href: `${ROUTES.COMPONENTS.url}/${doc.slug}`,
          }))}
        />
      </aside>
    </>
  );
}
