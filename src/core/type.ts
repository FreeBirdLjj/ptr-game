// TypeScript 要求 mixin 基类构造器使用 any[] 作为 rest 参数类型
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ConstructorArgs = any[];

export type AbstractConstructor<T = object> = abstract new (
  ...args: ConstructorArgs
) => T;
