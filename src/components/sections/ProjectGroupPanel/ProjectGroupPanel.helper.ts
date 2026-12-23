/* Las tarjetas van por parejas; si son impares, la primera ocupa todo el ancho. */
export function isFeaturedProject(projectIndex: number, projectCount: number): boolean {
  return projectIndex === 0 && projectCount % 2 === 1;
}
