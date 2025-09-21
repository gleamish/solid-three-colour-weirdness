import type { MergeProps } from "solid-js"
import { mergeProps } from "solid-js"
import type { S3 } from "solid-three"

export function defaultProps<T, K extends S3.KeyOfOptionals<T>>(
  props: T,
  defaults: Required<Pick<T, K>>,
): MergeProps<[Required<Pick<T, K>>, T]> {
  return mergeProps(defaults, props)
}
