// Every image in src/assets/team/ is bundled and looked up by the bare filename stored in team.json.
const modules = import.meta.glob<string>('../assets/team/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const byName: Record<string, string> = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1), url]),
)

export function teamImage(filename?: string): string | undefined {
  return filename ? byName[filename] : undefined
}
