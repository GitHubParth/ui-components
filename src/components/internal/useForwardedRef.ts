import { useImperativeHandle, useRef, type Ref, type RefObject } from 'react'

/** A ref the component can use itself, mirrored to the one the caller forwarded. */
export function useForwardedRef<T>(forwardedRef: Ref<T> | undefined): RefObject<T | null> {
  const ownRef = useRef<T>(null)
  useImperativeHandle(forwardedRef, () => ownRef.current as T, [])
  return ownRef
}
