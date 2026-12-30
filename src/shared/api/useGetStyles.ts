import type {
  PaintStyle,
  TextStyle,
  EffectStyle,
  GridStyle,
} from '@figma/plugin-typings/plugin-api-standalone'
import { usePluginRequest } from './usePluginRequest'

type Styles = {
  paints: PaintStyle[]
  texts: TextStyle[]
  effects: EffectStyle[]
  grids: GridStyle[]
}

export const useGetStyles = (onSuccess: (styles: Styles) => void) =>
  usePluginRequest('get-styles', onSuccess)
