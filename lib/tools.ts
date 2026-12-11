import { tools } from "@/registry/tools/tools";

export const getAllTools = () => tools;

export const getToolBySlug = (slug: string) =>
  tools.find((tool) => tool.slug === slug);

export const getToolsByCategory = (category: string) =>
  tools.filter((tool) => tool.category === category);
