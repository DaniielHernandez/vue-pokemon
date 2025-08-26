export const typeClass = (type: string) => {
  const map: Record<string, string> = {
    grass: 'bg-green-200 text-green-900',
    poison: 'bg-purple-200 text-purple-900',
    fire: 'bg-red-200 text-red-900',
    water: 'bg-blue-200 text-blue-900',
    // Agrega más tipos según necesidad
  }
  return map[type] ?? 'bg-gray-200 text-gray-800'
}
