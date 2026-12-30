const toPlainObject = (item: Variable | BaseStyle) => {
  const data: Record<string, unknown> = {}
  let source: object | null = item

  while (source && source !== Object.prototype) {
    for (const key of Object.getOwnPropertyNames(source)) {
      if (key === 'consumers' || key in data) continue
      const value = Reflect.get(item, key)
      if (typeof value !== 'function') data[key] = value
    }
    source = Object.getPrototypeOf(source)
  }

  return data
}

export const getVariables = async () =>
  (await figma.variables.getLocalVariablesAsync()).map(toPlainObject)

export const getStyles = async () => ({
  paints: (await figma.getLocalPaintStylesAsync()).map(toPlainObject),
  texts: (await figma.getLocalTextStylesAsync()).map(toPlainObject),
  effects: (await figma.getLocalEffectStylesAsync()).map(toPlainObject),
  grids: (await figma.getLocalGridStylesAsync()).map(toPlainObject),
})
