import type { Variable } from '@figma/plugin-typings/plugin-api-standalone'
import { usePluginRequest } from './usePluginRequest'

export const useGetVariables = (onSuccess: (variables: Variable[]) => void) =>
  usePluginRequest('get-variables', onSuccess)
