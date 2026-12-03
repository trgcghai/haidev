export type DocMetadata = {
  title: string;
  description: string;
  /**
   * Social/OG image URL for the post.
   * Use an absolute URL or a path under /public. Recommended size: 1200x630.
   */
  image?: string;
  /**
   * Category identifier, derived from the doc's content subfolder
   * (e.g. `content/components/*` → "components"). Not declared in frontmatter;
   * injected when docs are read. Used for filtering (see getDocsByCategory).
   */
  category?: string;
  /**
   * Flag to show a "New" badge/highlight in the UI.
   */
  new?: boolean;
  updated?: boolean;
  /**
   * Flag to pin the post to the top of the list.
   */
  pinned?: boolean;
  /**
   * Flag to indicate if the post is featured.
   */
  featured?: boolean;
  /**
   * Flag to hide the post from the UI. Useful for drafts or deprecated content.
   */
  hidden?: boolean;
  /**
   * Optional list of keywords for the post. Used for SEO and filtering.
   */
  keywords?: string;
  /**
   * Optional list of keywords for the post. Used for SEO and filtering.
   */
  tags?: string;
  /**
   * Optional group identifier for the post. Used to group related posts together in the UI.
   */
  group?: string;
  /**
   * Flag to indicate if the post should show a table of contents in the UI.
   */
  showToc?: boolean;
  /**
   * Post creation date as an ISO date string (e.g. YYYY-MM-DD). Used for sorting.
   */
  createdAt: string;
  /**
   * Last updated date as an ISO date string (e.g. YYYY-MM-DD).
   */
  updatedAt: string;
};

export type Doc = {
  /** Parsed frontmatter metadata from the MDX file. */
  metadata: DocMetadata;
  /** Slug derived from the MDX filename (without extension). */
  slug: string;
  /** MDX content body without frontmatter. */
  content: string;
};

/**
 * Minimal doc data for client components that don't need the full content.
 * Reduces serialization overhead and bundle size.
 */
export type DocPreview = {
  slug: string;
  title: string;
  category?: string;
};
