import { getCollection } from "astro:content";

const featured = ["its", "findmyfamily", "business/bi-vinculacion", "article", "blindshades"];

export async function getFeaturedProjects() {
  const projects = await getCollection("work");
  return featured.map((id) => {
    const project = projects.find((entry) => entry.id === id);
    if (!project) throw new Error(`Proyecto no encontrado: ${id}`);
    return project;
  });
}
