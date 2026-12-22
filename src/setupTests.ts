import '@testing-library/jest-dom'
import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers'

// Vitest 5 widened `Assertion<T>` to `Assertion<R, T>`; jest-dom 6.9.x still
// augments the old single-param shape, so its matcher types are dropped.
// Augment `Matchers` (which `Assertion` extends) with the new signature.
// Remove once @testing-library/jest-dom ships Vitest 5 typings.
declare module 'vitest' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Matchers<
    R extends void | Promise<void> = void | Promise<void>,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    T = unknown,
  > extends TestingLibraryMatchers<unknown, R> {}
}
