import { getStyles, getVariables } from './exports'

figma.showUI(__html__, { width: 400, height: 600 })

figma.ui.onmessage = async (type: unknown) => {
  try {
    if (type === 'get-variables') figma.ui.postMessage({ type, data: await getVariables() })
    if (type === 'get-styles') figma.ui.postMessage({ type, data: await getStyles() })
  } catch (error) {
    figma.ui.postMessage({ type, error: String(error) })
  }
}
