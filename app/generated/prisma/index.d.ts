
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Campo
 * 
 */
export type Campo = $Result.DefaultSelection<Prisma.$CampoPayload>
/**
 * Model Inspeccion
 * 
 */
export type Inspeccion = $Result.DefaultSelection<Prisma.$InspeccionPayload>
/**
 * Model Arbol
 * 
 */
export type Arbol = $Result.DefaultSelection<Prisma.$ArbolPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Calidad: {
  A: 'A',
  B: 'B',
  C: 'C'
};

export type Calidad = (typeof Calidad)[keyof typeof Calidad]

}

export type Calidad = $Enums.Calidad

export const Calidad: typeof $Enums.Calidad

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Campos
 * const campos = await prisma.campo.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Campos
   * const campos = await prisma.campo.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.campo`: Exposes CRUD operations for the **Campo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Campos
    * const campos = await prisma.campo.findMany()
    * ```
    */
  get campo(): Prisma.CampoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inspeccion`: Exposes CRUD operations for the **Inspeccion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inspeccions
    * const inspeccions = await prisma.inspeccion.findMany()
    * ```
    */
  get inspeccion(): Prisma.InspeccionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.arbol`: Exposes CRUD operations for the **Arbol** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Arbols
    * const arbols = await prisma.arbol.findMany()
    * ```
    */
  get arbol(): Prisma.ArbolDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.5.0
   * Query Engine version: 280c870be64f457428992c43c1f6d557fab6e29e
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Campo: 'Campo',
    Inspeccion: 'Inspeccion',
    Arbol: 'Arbol'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "campo" | "inspeccion" | "arbol"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Campo: {
        payload: Prisma.$CampoPayload<ExtArgs>
        fields: Prisma.CampoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CampoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CampoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          findFirst: {
            args: Prisma.CampoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CampoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          findMany: {
            args: Prisma.CampoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>[]
          }
          create: {
            args: Prisma.CampoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          createMany: {
            args: Prisma.CampoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CampoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>[]
          }
          delete: {
            args: Prisma.CampoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          update: {
            args: Prisma.CampoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          deleteMany: {
            args: Prisma.CampoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CampoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CampoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>[]
          }
          upsert: {
            args: Prisma.CampoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CampoPayload>
          }
          aggregate: {
            args: Prisma.CampoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCampo>
          }
          groupBy: {
            args: Prisma.CampoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CampoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CampoCountArgs<ExtArgs>
            result: $Utils.Optional<CampoCountAggregateOutputType> | number
          }
        }
      }
      Inspeccion: {
        payload: Prisma.$InspeccionPayload<ExtArgs>
        fields: Prisma.InspeccionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InspeccionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InspeccionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          findFirst: {
            args: Prisma.InspeccionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InspeccionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          findMany: {
            args: Prisma.InspeccionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          create: {
            args: Prisma.InspeccionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          createMany: {
            args: Prisma.InspeccionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InspeccionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          delete: {
            args: Prisma.InspeccionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          update: {
            args: Prisma.InspeccionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          deleteMany: {
            args: Prisma.InspeccionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InspeccionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InspeccionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>[]
          }
          upsert: {
            args: Prisma.InspeccionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InspeccionPayload>
          }
          aggregate: {
            args: Prisma.InspeccionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInspeccion>
          }
          groupBy: {
            args: Prisma.InspeccionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InspeccionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InspeccionCountArgs<ExtArgs>
            result: $Utils.Optional<InspeccionCountAggregateOutputType> | number
          }
        }
      }
      Arbol: {
        payload: Prisma.$ArbolPayload<ExtArgs>
        fields: Prisma.ArbolFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArbolFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArbolFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          findFirst: {
            args: Prisma.ArbolFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArbolFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          findMany: {
            args: Prisma.ArbolFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>[]
          }
          create: {
            args: Prisma.ArbolCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          createMany: {
            args: Prisma.ArbolCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArbolCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>[]
          }
          delete: {
            args: Prisma.ArbolDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          update: {
            args: Prisma.ArbolUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          deleteMany: {
            args: Prisma.ArbolDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArbolUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArbolUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>[]
          }
          upsert: {
            args: Prisma.ArbolUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbolPayload>
          }
          aggregate: {
            args: Prisma.ArbolAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArbol>
          }
          groupBy: {
            args: Prisma.ArbolGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArbolGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArbolCountArgs<ExtArgs>
            result: $Utils.Optional<ArbolCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    campo?: CampoOmit
    inspeccion?: InspeccionOmit
    arbol?: ArbolOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CampoCountOutputType
   */

  export type CampoCountOutputType = {
    inspections: number
  }

  export type CampoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspections?: boolean | CampoCountOutputTypeCountInspectionsArgs
  }

  // Custom InputTypes
  /**
   * CampoCountOutputType without action
   */
  export type CampoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CampoCountOutputType
     */
    select?: CampoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CampoCountOutputType without action
   */
  export type CampoCountOutputTypeCountInspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InspeccionWhereInput
  }


  /**
   * Count Type InspeccionCountOutputType
   */

  export type InspeccionCountOutputType = {
    trees: number
  }

  export type InspeccionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    trees?: boolean | InspeccionCountOutputTypeCountTreesArgs
  }

  // Custom InputTypes
  /**
   * InspeccionCountOutputType without action
   */
  export type InspeccionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InspeccionCountOutputType
     */
    select?: InspeccionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InspeccionCountOutputType without action
   */
  export type InspeccionCountOutputTypeCountTreesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArbolWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Campo
   */

  export type AggregateCampo = {
    _count: CampoCountAggregateOutputType | null
    _min: CampoMinAggregateOutputType | null
    _max: CampoMaxAggregateOutputType | null
  }

  export type CampoMinAggregateOutputType = {
    id: string | null
    name: string | null
    company: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CampoMaxAggregateOutputType = {
    id: string | null
    name: string | null
    company: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CampoCountAggregateOutputType = {
    id: number
    name: number
    company: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CampoMinAggregateInputType = {
    id?: true
    name?: true
    company?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CampoMaxAggregateInputType = {
    id?: true
    name?: true
    company?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CampoCountAggregateInputType = {
    id?: true
    name?: true
    company?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CampoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Campo to aggregate.
     */
    where?: CampoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Campos to fetch.
     */
    orderBy?: CampoOrderByWithRelationInput | CampoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CampoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Campos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Campos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Campos
    **/
    _count?: true | CampoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CampoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CampoMaxAggregateInputType
  }

  export type GetCampoAggregateType<T extends CampoAggregateArgs> = {
        [P in keyof T & keyof AggregateCampo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCampo[P]>
      : GetScalarType<T[P], AggregateCampo[P]>
  }




  export type CampoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CampoWhereInput
    orderBy?: CampoOrderByWithAggregationInput | CampoOrderByWithAggregationInput[]
    by: CampoScalarFieldEnum[] | CampoScalarFieldEnum
    having?: CampoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CampoCountAggregateInputType | true
    _min?: CampoMinAggregateInputType
    _max?: CampoMaxAggregateInputType
  }

  export type CampoGroupByOutputType = {
    id: string
    name: string
    company: string | null
    createdAt: Date
    updatedAt: Date
    _count: CampoCountAggregateOutputType | null
    _min: CampoMinAggregateOutputType | null
    _max: CampoMaxAggregateOutputType | null
  }

  type GetCampoGroupByPayload<T extends CampoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CampoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CampoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CampoGroupByOutputType[P]>
            : GetScalarType<T[P], CampoGroupByOutputType[P]>
        }
      >
    >


  export type CampoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    company?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inspections?: boolean | Campo$inspectionsArgs<ExtArgs>
    _count?: boolean | CampoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["campo"]>

  export type CampoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    company?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["campo"]>

  export type CampoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    company?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["campo"]>

  export type CampoSelectScalar = {
    id?: boolean
    name?: boolean
    company?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CampoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "company" | "createdAt" | "updatedAt", ExtArgs["result"]["campo"]>
  export type CampoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspections?: boolean | Campo$inspectionsArgs<ExtArgs>
    _count?: boolean | CampoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CampoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CampoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CampoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Campo"
    objects: {
      inspections: Prisma.$InspeccionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      company: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["campo"]>
    composites: {}
  }

  type CampoGetPayload<S extends boolean | null | undefined | CampoDefaultArgs> = $Result.GetResult<Prisma.$CampoPayload, S>

  type CampoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CampoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CampoCountAggregateInputType | true
    }

  export interface CampoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Campo'], meta: { name: 'Campo' } }
    /**
     * Find zero or one Campo that matches the filter.
     * @param {CampoFindUniqueArgs} args - Arguments to find a Campo
     * @example
     * // Get one Campo
     * const campo = await prisma.campo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CampoFindUniqueArgs>(args: SelectSubset<T, CampoFindUniqueArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Campo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CampoFindUniqueOrThrowArgs} args - Arguments to find a Campo
     * @example
     * // Get one Campo
     * const campo = await prisma.campo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CampoFindUniqueOrThrowArgs>(args: SelectSubset<T, CampoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Campo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoFindFirstArgs} args - Arguments to find a Campo
     * @example
     * // Get one Campo
     * const campo = await prisma.campo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CampoFindFirstArgs>(args?: SelectSubset<T, CampoFindFirstArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Campo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoFindFirstOrThrowArgs} args - Arguments to find a Campo
     * @example
     * // Get one Campo
     * const campo = await prisma.campo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CampoFindFirstOrThrowArgs>(args?: SelectSubset<T, CampoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Campos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Campos
     * const campos = await prisma.campo.findMany()
     * 
     * // Get first 10 Campos
     * const campos = await prisma.campo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const campoWithIdOnly = await prisma.campo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CampoFindManyArgs>(args?: SelectSubset<T, CampoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Campo.
     * @param {CampoCreateArgs} args - Arguments to create a Campo.
     * @example
     * // Create one Campo
     * const Campo = await prisma.campo.create({
     *   data: {
     *     // ... data to create a Campo
     *   }
     * })
     * 
     */
    create<T extends CampoCreateArgs>(args: SelectSubset<T, CampoCreateArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Campos.
     * @param {CampoCreateManyArgs} args - Arguments to create many Campos.
     * @example
     * // Create many Campos
     * const campo = await prisma.campo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CampoCreateManyArgs>(args?: SelectSubset<T, CampoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Campos and returns the data saved in the database.
     * @param {CampoCreateManyAndReturnArgs} args - Arguments to create many Campos.
     * @example
     * // Create many Campos
     * const campo = await prisma.campo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Campos and only return the `id`
     * const campoWithIdOnly = await prisma.campo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CampoCreateManyAndReturnArgs>(args?: SelectSubset<T, CampoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Campo.
     * @param {CampoDeleteArgs} args - Arguments to delete one Campo.
     * @example
     * // Delete one Campo
     * const Campo = await prisma.campo.delete({
     *   where: {
     *     // ... filter to delete one Campo
     *   }
     * })
     * 
     */
    delete<T extends CampoDeleteArgs>(args: SelectSubset<T, CampoDeleteArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Campo.
     * @param {CampoUpdateArgs} args - Arguments to update one Campo.
     * @example
     * // Update one Campo
     * const campo = await prisma.campo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CampoUpdateArgs>(args: SelectSubset<T, CampoUpdateArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Campos.
     * @param {CampoDeleteManyArgs} args - Arguments to filter Campos to delete.
     * @example
     * // Delete a few Campos
     * const { count } = await prisma.campo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CampoDeleteManyArgs>(args?: SelectSubset<T, CampoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Campos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Campos
     * const campo = await prisma.campo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CampoUpdateManyArgs>(args: SelectSubset<T, CampoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Campos and returns the data updated in the database.
     * @param {CampoUpdateManyAndReturnArgs} args - Arguments to update many Campos.
     * @example
     * // Update many Campos
     * const campo = await prisma.campo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Campos and only return the `id`
     * const campoWithIdOnly = await prisma.campo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CampoUpdateManyAndReturnArgs>(args: SelectSubset<T, CampoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Campo.
     * @param {CampoUpsertArgs} args - Arguments to update or create a Campo.
     * @example
     * // Update or create a Campo
     * const campo = await prisma.campo.upsert({
     *   create: {
     *     // ... data to create a Campo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Campo we want to update
     *   }
     * })
     */
    upsert<T extends CampoUpsertArgs>(args: SelectSubset<T, CampoUpsertArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Campos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoCountArgs} args - Arguments to filter Campos to count.
     * @example
     * // Count the number of Campos
     * const count = await prisma.campo.count({
     *   where: {
     *     // ... the filter for the Campos we want to count
     *   }
     * })
    **/
    count<T extends CampoCountArgs>(
      args?: Subset<T, CampoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CampoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Campo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CampoAggregateArgs>(args: Subset<T, CampoAggregateArgs>): Prisma.PrismaPromise<GetCampoAggregateType<T>>

    /**
     * Group by Campo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CampoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CampoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CampoGroupByArgs['orderBy'] }
        : { orderBy?: CampoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CampoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Campo model
   */
  readonly fields: CampoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Campo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CampoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inspections<T extends Campo$inspectionsArgs<ExtArgs> = {}>(args?: Subset<T, Campo$inspectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Campo model
   */
  interface CampoFieldRefs {
    readonly id: FieldRef<"Campo", 'String'>
    readonly name: FieldRef<"Campo", 'String'>
    readonly company: FieldRef<"Campo", 'String'>
    readonly createdAt: FieldRef<"Campo", 'DateTime'>
    readonly updatedAt: FieldRef<"Campo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Campo findUnique
   */
  export type CampoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter, which Campo to fetch.
     */
    where: CampoWhereUniqueInput
  }

  /**
   * Campo findUniqueOrThrow
   */
  export type CampoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter, which Campo to fetch.
     */
    where: CampoWhereUniqueInput
  }

  /**
   * Campo findFirst
   */
  export type CampoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter, which Campo to fetch.
     */
    where?: CampoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Campos to fetch.
     */
    orderBy?: CampoOrderByWithRelationInput | CampoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Campos.
     */
    cursor?: CampoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Campos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Campos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Campos.
     */
    distinct?: CampoScalarFieldEnum | CampoScalarFieldEnum[]
  }

  /**
   * Campo findFirstOrThrow
   */
  export type CampoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter, which Campo to fetch.
     */
    where?: CampoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Campos to fetch.
     */
    orderBy?: CampoOrderByWithRelationInput | CampoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Campos.
     */
    cursor?: CampoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Campos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Campos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Campos.
     */
    distinct?: CampoScalarFieldEnum | CampoScalarFieldEnum[]
  }

  /**
   * Campo findMany
   */
  export type CampoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter, which Campos to fetch.
     */
    where?: CampoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Campos to fetch.
     */
    orderBy?: CampoOrderByWithRelationInput | CampoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Campos.
     */
    cursor?: CampoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Campos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Campos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Campos.
     */
    distinct?: CampoScalarFieldEnum | CampoScalarFieldEnum[]
  }

  /**
   * Campo create
   */
  export type CampoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * The data needed to create a Campo.
     */
    data: XOR<CampoCreateInput, CampoUncheckedCreateInput>
  }

  /**
   * Campo createMany
   */
  export type CampoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Campos.
     */
    data: CampoCreateManyInput | CampoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Campo createManyAndReturn
   */
  export type CampoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * The data used to create many Campos.
     */
    data: CampoCreateManyInput | CampoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Campo update
   */
  export type CampoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * The data needed to update a Campo.
     */
    data: XOR<CampoUpdateInput, CampoUncheckedUpdateInput>
    /**
     * Choose, which Campo to update.
     */
    where: CampoWhereUniqueInput
  }

  /**
   * Campo updateMany
   */
  export type CampoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Campos.
     */
    data: XOR<CampoUpdateManyMutationInput, CampoUncheckedUpdateManyInput>
    /**
     * Filter which Campos to update
     */
    where?: CampoWhereInput
    /**
     * Limit how many Campos to update.
     */
    limit?: number
  }

  /**
   * Campo updateManyAndReturn
   */
  export type CampoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * The data used to update Campos.
     */
    data: XOR<CampoUpdateManyMutationInput, CampoUncheckedUpdateManyInput>
    /**
     * Filter which Campos to update
     */
    where?: CampoWhereInput
    /**
     * Limit how many Campos to update.
     */
    limit?: number
  }

  /**
   * Campo upsert
   */
  export type CampoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * The filter to search for the Campo to update in case it exists.
     */
    where: CampoWhereUniqueInput
    /**
     * In case the Campo found by the `where` argument doesn't exist, create a new Campo with this data.
     */
    create: XOR<CampoCreateInput, CampoUncheckedCreateInput>
    /**
     * In case the Campo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CampoUpdateInput, CampoUncheckedUpdateInput>
  }

  /**
   * Campo delete
   */
  export type CampoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
    /**
     * Filter which Campo to delete.
     */
    where: CampoWhereUniqueInput
  }

  /**
   * Campo deleteMany
   */
  export type CampoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Campos to delete
     */
    where?: CampoWhereInput
    /**
     * Limit how many Campos to delete.
     */
    limit?: number
  }

  /**
   * Campo.inspections
   */
  export type Campo$inspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    where?: InspeccionWhereInput
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    cursor?: InspeccionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Campo without action
   */
  export type CampoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Campo
     */
    select?: CampoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Campo
     */
    omit?: CampoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CampoInclude<ExtArgs> | null
  }


  /**
   * Model Inspeccion
   */

  export type AggregateInspeccion = {
    _count: InspeccionCountAggregateOutputType | null
    _avg: InspeccionAvgAggregateOutputType | null
    _sum: InspeccionSumAggregateOutputType | null
    _min: InspeccionMinAggregateOutputType | null
    _max: InspeccionMaxAggregateOutputType | null
  }

  export type InspeccionAvgAggregateOutputType = {
    plantingYear: number | null
    parcel: number | null
    parcelArea: number | null
  }

  export type InspeccionSumAggregateOutputType = {
    plantingYear: number | null
    parcel: number | null
    parcelArea: number | null
  }

  export type InspeccionMinAggregateOutputType = {
    id: string | null
    fieldId: string | null
    lot: string | null
    species: string | null
    plantingYear: number | null
    parcel: number | null
    parcelArea: number | null
    inspectionDate: Date | null
    inspector: string | null
    observations: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InspeccionMaxAggregateOutputType = {
    id: string | null
    fieldId: string | null
    lot: string | null
    species: string | null
    plantingYear: number | null
    parcel: number | null
    parcelArea: number | null
    inspectionDate: Date | null
    inspector: string | null
    observations: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InspeccionCountAggregateOutputType = {
    id: number
    fieldId: number
    lot: number
    species: number
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: number
    inspector: number
    observations: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InspeccionAvgAggregateInputType = {
    plantingYear?: true
    parcel?: true
    parcelArea?: true
  }

  export type InspeccionSumAggregateInputType = {
    plantingYear?: true
    parcel?: true
    parcelArea?: true
  }

  export type InspeccionMinAggregateInputType = {
    id?: true
    fieldId?: true
    lot?: true
    species?: true
    plantingYear?: true
    parcel?: true
    parcelArea?: true
    inspectionDate?: true
    inspector?: true
    observations?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InspeccionMaxAggregateInputType = {
    id?: true
    fieldId?: true
    lot?: true
    species?: true
    plantingYear?: true
    parcel?: true
    parcelArea?: true
    inspectionDate?: true
    inspector?: true
    observations?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InspeccionCountAggregateInputType = {
    id?: true
    fieldId?: true
    lot?: true
    species?: true
    plantingYear?: true
    parcel?: true
    parcelArea?: true
    inspectionDate?: true
    inspector?: true
    observations?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InspeccionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inspeccion to aggregate.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inspeccions
    **/
    _count?: true | InspeccionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InspeccionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InspeccionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InspeccionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InspeccionMaxAggregateInputType
  }

  export type GetInspeccionAggregateType<T extends InspeccionAggregateArgs> = {
        [P in keyof T & keyof AggregateInspeccion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInspeccion[P]>
      : GetScalarType<T[P], AggregateInspeccion[P]>
  }




  export type InspeccionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InspeccionWhereInput
    orderBy?: InspeccionOrderByWithAggregationInput | InspeccionOrderByWithAggregationInput[]
    by: InspeccionScalarFieldEnum[] | InspeccionScalarFieldEnum
    having?: InspeccionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InspeccionCountAggregateInputType | true
    _avg?: InspeccionAvgAggregateInputType
    _sum?: InspeccionSumAggregateInputType
    _min?: InspeccionMinAggregateInputType
    _max?: InspeccionMaxAggregateInputType
  }

  export type InspeccionGroupByOutputType = {
    id: string
    fieldId: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date
    inspector: string | null
    observations: string | null
    createdAt: Date
    updatedAt: Date
    _count: InspeccionCountAggregateOutputType | null
    _avg: InspeccionAvgAggregateOutputType | null
    _sum: InspeccionSumAggregateOutputType | null
    _min: InspeccionMinAggregateOutputType | null
    _max: InspeccionMaxAggregateOutputType | null
  }

  type GetInspeccionGroupByPayload<T extends InspeccionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InspeccionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InspeccionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InspeccionGroupByOutputType[P]>
            : GetScalarType<T[P], InspeccionGroupByOutputType[P]>
        }
      >
    >


  export type InspeccionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fieldId?: boolean
    lot?: boolean
    species?: boolean
    plantingYear?: boolean
    parcel?: boolean
    parcelArea?: boolean
    inspectionDate?: boolean
    inspector?: boolean
    observations?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    field?: boolean | CampoDefaultArgs<ExtArgs>
    trees?: boolean | Inspeccion$treesArgs<ExtArgs>
    _count?: boolean | InspeccionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fieldId?: boolean
    lot?: boolean
    species?: boolean
    plantingYear?: boolean
    parcel?: boolean
    parcelArea?: boolean
    inspectionDate?: boolean
    inspector?: boolean
    observations?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    field?: boolean | CampoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fieldId?: boolean
    lot?: boolean
    species?: boolean
    plantingYear?: boolean
    parcel?: boolean
    parcelArea?: boolean
    inspectionDate?: boolean
    inspector?: boolean
    observations?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    field?: boolean | CampoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inspeccion"]>

  export type InspeccionSelectScalar = {
    id?: boolean
    fieldId?: boolean
    lot?: boolean
    species?: boolean
    plantingYear?: boolean
    parcel?: boolean
    parcelArea?: boolean
    inspectionDate?: boolean
    inspector?: boolean
    observations?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InspeccionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fieldId" | "lot" | "species" | "plantingYear" | "parcel" | "parcelArea" | "inspectionDate" | "inspector" | "observations" | "createdAt" | "updatedAt", ExtArgs["result"]["inspeccion"]>
  export type InspeccionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    field?: boolean | CampoDefaultArgs<ExtArgs>
    trees?: boolean | Inspeccion$treesArgs<ExtArgs>
    _count?: boolean | InspeccionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InspeccionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    field?: boolean | CampoDefaultArgs<ExtArgs>
  }
  export type InspeccionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    field?: boolean | CampoDefaultArgs<ExtArgs>
  }

  export type $InspeccionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inspeccion"
    objects: {
      field: Prisma.$CampoPayload<ExtArgs>
      trees: Prisma.$ArbolPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fieldId: string
      lot: string
      species: string
      plantingYear: number
      parcel: number
      parcelArea: number
      inspectionDate: Date
      inspector: string | null
      observations: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["inspeccion"]>
    composites: {}
  }

  type InspeccionGetPayload<S extends boolean | null | undefined | InspeccionDefaultArgs> = $Result.GetResult<Prisma.$InspeccionPayload, S>

  type InspeccionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InspeccionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InspeccionCountAggregateInputType | true
    }

  export interface InspeccionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inspeccion'], meta: { name: 'Inspeccion' } }
    /**
     * Find zero or one Inspeccion that matches the filter.
     * @param {InspeccionFindUniqueArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InspeccionFindUniqueArgs>(args: SelectSubset<T, InspeccionFindUniqueArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inspeccion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InspeccionFindUniqueOrThrowArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InspeccionFindUniqueOrThrowArgs>(args: SelectSubset<T, InspeccionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inspeccion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindFirstArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InspeccionFindFirstArgs>(args?: SelectSubset<T, InspeccionFindFirstArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inspeccion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindFirstOrThrowArgs} args - Arguments to find a Inspeccion
     * @example
     * // Get one Inspeccion
     * const inspeccion = await prisma.inspeccion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InspeccionFindFirstOrThrowArgs>(args?: SelectSubset<T, InspeccionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inspeccions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inspeccions
     * const inspeccions = await prisma.inspeccion.findMany()
     * 
     * // Get first 10 Inspeccions
     * const inspeccions = await prisma.inspeccion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InspeccionFindManyArgs>(args?: SelectSubset<T, InspeccionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inspeccion.
     * @param {InspeccionCreateArgs} args - Arguments to create a Inspeccion.
     * @example
     * // Create one Inspeccion
     * const Inspeccion = await prisma.inspeccion.create({
     *   data: {
     *     // ... data to create a Inspeccion
     *   }
     * })
     * 
     */
    create<T extends InspeccionCreateArgs>(args: SelectSubset<T, InspeccionCreateArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inspeccions.
     * @param {InspeccionCreateManyArgs} args - Arguments to create many Inspeccions.
     * @example
     * // Create many Inspeccions
     * const inspeccion = await prisma.inspeccion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InspeccionCreateManyArgs>(args?: SelectSubset<T, InspeccionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Inspeccions and returns the data saved in the database.
     * @param {InspeccionCreateManyAndReturnArgs} args - Arguments to create many Inspeccions.
     * @example
     * // Create many Inspeccions
     * const inspeccion = await prisma.inspeccion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Inspeccions and only return the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InspeccionCreateManyAndReturnArgs>(args?: SelectSubset<T, InspeccionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Inspeccion.
     * @param {InspeccionDeleteArgs} args - Arguments to delete one Inspeccion.
     * @example
     * // Delete one Inspeccion
     * const Inspeccion = await prisma.inspeccion.delete({
     *   where: {
     *     // ... filter to delete one Inspeccion
     *   }
     * })
     * 
     */
    delete<T extends InspeccionDeleteArgs>(args: SelectSubset<T, InspeccionDeleteArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inspeccion.
     * @param {InspeccionUpdateArgs} args - Arguments to update one Inspeccion.
     * @example
     * // Update one Inspeccion
     * const inspeccion = await prisma.inspeccion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InspeccionUpdateArgs>(args: SelectSubset<T, InspeccionUpdateArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inspeccions.
     * @param {InspeccionDeleteManyArgs} args - Arguments to filter Inspeccions to delete.
     * @example
     * // Delete a few Inspeccions
     * const { count } = await prisma.inspeccion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InspeccionDeleteManyArgs>(args?: SelectSubset<T, InspeccionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inspeccions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inspeccions
     * const inspeccion = await prisma.inspeccion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InspeccionUpdateManyArgs>(args: SelectSubset<T, InspeccionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inspeccions and returns the data updated in the database.
     * @param {InspeccionUpdateManyAndReturnArgs} args - Arguments to update many Inspeccions.
     * @example
     * // Update many Inspeccions
     * const inspeccion = await prisma.inspeccion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Inspeccions and only return the `id`
     * const inspeccionWithIdOnly = await prisma.inspeccion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InspeccionUpdateManyAndReturnArgs>(args: SelectSubset<T, InspeccionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Inspeccion.
     * @param {InspeccionUpsertArgs} args - Arguments to update or create a Inspeccion.
     * @example
     * // Update or create a Inspeccion
     * const inspeccion = await prisma.inspeccion.upsert({
     *   create: {
     *     // ... data to create a Inspeccion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inspeccion we want to update
     *   }
     * })
     */
    upsert<T extends InspeccionUpsertArgs>(args: SelectSubset<T, InspeccionUpsertArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inspeccions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionCountArgs} args - Arguments to filter Inspeccions to count.
     * @example
     * // Count the number of Inspeccions
     * const count = await prisma.inspeccion.count({
     *   where: {
     *     // ... the filter for the Inspeccions we want to count
     *   }
     * })
    **/
    count<T extends InspeccionCountArgs>(
      args?: Subset<T, InspeccionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InspeccionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inspeccion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InspeccionAggregateArgs>(args: Subset<T, InspeccionAggregateArgs>): Prisma.PrismaPromise<GetInspeccionAggregateType<T>>

    /**
     * Group by Inspeccion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InspeccionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InspeccionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InspeccionGroupByArgs['orderBy'] }
        : { orderBy?: InspeccionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InspeccionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInspeccionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inspeccion model
   */
  readonly fields: InspeccionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inspeccion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InspeccionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    field<T extends CampoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CampoDefaultArgs<ExtArgs>>): Prisma__CampoClient<$Result.GetResult<Prisma.$CampoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    trees<T extends Inspeccion$treesArgs<ExtArgs> = {}>(args?: Subset<T, Inspeccion$treesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inspeccion model
   */
  interface InspeccionFieldRefs {
    readonly id: FieldRef<"Inspeccion", 'String'>
    readonly fieldId: FieldRef<"Inspeccion", 'String'>
    readonly lot: FieldRef<"Inspeccion", 'String'>
    readonly species: FieldRef<"Inspeccion", 'String'>
    readonly plantingYear: FieldRef<"Inspeccion", 'Int'>
    readonly parcel: FieldRef<"Inspeccion", 'Int'>
    readonly parcelArea: FieldRef<"Inspeccion", 'Float'>
    readonly inspectionDate: FieldRef<"Inspeccion", 'DateTime'>
    readonly inspector: FieldRef<"Inspeccion", 'String'>
    readonly observations: FieldRef<"Inspeccion", 'String'>
    readonly createdAt: FieldRef<"Inspeccion", 'DateTime'>
    readonly updatedAt: FieldRef<"Inspeccion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Inspeccion findUnique
   */
  export type InspeccionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion findUniqueOrThrow
   */
  export type InspeccionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion findFirst
   */
  export type InspeccionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion findFirstOrThrow
   */
  export type InspeccionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccion to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion findMany
   */
  export type InspeccionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter, which Inspeccions to fetch.
     */
    where?: InspeccionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inspeccions to fetch.
     */
    orderBy?: InspeccionOrderByWithRelationInput | InspeccionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inspeccions.
     */
    cursor?: InspeccionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inspeccions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inspeccions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inspeccions.
     */
    distinct?: InspeccionScalarFieldEnum | InspeccionScalarFieldEnum[]
  }

  /**
   * Inspeccion create
   */
  export type InspeccionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The data needed to create a Inspeccion.
     */
    data: XOR<InspeccionCreateInput, InspeccionUncheckedCreateInput>
  }

  /**
   * Inspeccion createMany
   */
  export type InspeccionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inspeccions.
     */
    data: InspeccionCreateManyInput | InspeccionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inspeccion createManyAndReturn
   */
  export type InspeccionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * The data used to create many Inspeccions.
     */
    data: InspeccionCreateManyInput | InspeccionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inspeccion update
   */
  export type InspeccionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The data needed to update a Inspeccion.
     */
    data: XOR<InspeccionUpdateInput, InspeccionUncheckedUpdateInput>
    /**
     * Choose, which Inspeccion to update.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion updateMany
   */
  export type InspeccionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inspeccions.
     */
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyInput>
    /**
     * Filter which Inspeccions to update
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to update.
     */
    limit?: number
  }

  /**
   * Inspeccion updateManyAndReturn
   */
  export type InspeccionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * The data used to update Inspeccions.
     */
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyInput>
    /**
     * Filter which Inspeccions to update
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inspeccion upsert
   */
  export type InspeccionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * The filter to search for the Inspeccion to update in case it exists.
     */
    where: InspeccionWhereUniqueInput
    /**
     * In case the Inspeccion found by the `where` argument doesn't exist, create a new Inspeccion with this data.
     */
    create: XOR<InspeccionCreateInput, InspeccionUncheckedCreateInput>
    /**
     * In case the Inspeccion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InspeccionUpdateInput, InspeccionUncheckedUpdateInput>
  }

  /**
   * Inspeccion delete
   */
  export type InspeccionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
    /**
     * Filter which Inspeccion to delete.
     */
    where: InspeccionWhereUniqueInput
  }

  /**
   * Inspeccion deleteMany
   */
  export type InspeccionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inspeccions to delete
     */
    where?: InspeccionWhereInput
    /**
     * Limit how many Inspeccions to delete.
     */
    limit?: number
  }

  /**
   * Inspeccion.trees
   */
  export type Inspeccion$treesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    where?: ArbolWhereInput
    orderBy?: ArbolOrderByWithRelationInput | ArbolOrderByWithRelationInput[]
    cursor?: ArbolWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArbolScalarFieldEnum | ArbolScalarFieldEnum[]
  }

  /**
   * Inspeccion without action
   */
  export type InspeccionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inspeccion
     */
    select?: InspeccionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inspeccion
     */
    omit?: InspeccionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InspeccionInclude<ExtArgs> | null
  }


  /**
   * Model Arbol
   */

  export type AggregateArbol = {
    _count: ArbolCountAggregateOutputType | null
    _avg: ArbolAvgAggregateOutputType | null
    _sum: ArbolSumAggregateOutputType | null
    _min: ArbolMinAggregateOutputType | null
    _max: ArbolMaxAggregateOutputType | null
  }

  export type ArbolAvgAggregateOutputType = {
    treeNumber: number | null
    dap: number | null
    totalHeight: number | null
    pruningHeight: number | null
  }

  export type ArbolSumAggregateOutputType = {
    treeNumber: number | null
    dap: number | null
    totalHeight: number | null
    pruningHeight: number | null
  }

  export type ArbolMinAggregateOutputType = {
    id: string | null
    inspectionId: string | null
    treeNumber: number | null
    dap: number | null
    totalHeight: number | null
    wasPruned: boolean | null
    pruningHeight: number | null
    quality: $Enums.Calidad | null
    observation: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArbolMaxAggregateOutputType = {
    id: string | null
    inspectionId: string | null
    treeNumber: number | null
    dap: number | null
    totalHeight: number | null
    wasPruned: boolean | null
    pruningHeight: number | null
    quality: $Enums.Calidad | null
    observation: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArbolCountAggregateOutputType = {
    id: number
    inspectionId: number
    treeNumber: number
    dap: number
    totalHeight: number
    wasPruned: number
    pruningHeight: number
    quality: number
    observation: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ArbolAvgAggregateInputType = {
    treeNumber?: true
    dap?: true
    totalHeight?: true
    pruningHeight?: true
  }

  export type ArbolSumAggregateInputType = {
    treeNumber?: true
    dap?: true
    totalHeight?: true
    pruningHeight?: true
  }

  export type ArbolMinAggregateInputType = {
    id?: true
    inspectionId?: true
    treeNumber?: true
    dap?: true
    totalHeight?: true
    wasPruned?: true
    pruningHeight?: true
    quality?: true
    observation?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArbolMaxAggregateInputType = {
    id?: true
    inspectionId?: true
    treeNumber?: true
    dap?: true
    totalHeight?: true
    wasPruned?: true
    pruningHeight?: true
    quality?: true
    observation?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArbolCountAggregateInputType = {
    id?: true
    inspectionId?: true
    treeNumber?: true
    dap?: true
    totalHeight?: true
    wasPruned?: true
    pruningHeight?: true
    quality?: true
    observation?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ArbolAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Arbol to aggregate.
     */
    where?: ArbolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arbols to fetch.
     */
    orderBy?: ArbolOrderByWithRelationInput | ArbolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArbolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arbols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arbols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Arbols
    **/
    _count?: true | ArbolCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArbolAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArbolSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArbolMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArbolMaxAggregateInputType
  }

  export type GetArbolAggregateType<T extends ArbolAggregateArgs> = {
        [P in keyof T & keyof AggregateArbol]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArbol[P]>
      : GetScalarType<T[P], AggregateArbol[P]>
  }




  export type ArbolGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArbolWhereInput
    orderBy?: ArbolOrderByWithAggregationInput | ArbolOrderByWithAggregationInput[]
    by: ArbolScalarFieldEnum[] | ArbolScalarFieldEnum
    having?: ArbolScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArbolCountAggregateInputType | true
    _avg?: ArbolAvgAggregateInputType
    _sum?: ArbolSumAggregateInputType
    _min?: ArbolMinAggregateInputType
    _max?: ArbolMaxAggregateInputType
  }

  export type ArbolGroupByOutputType = {
    id: string
    inspectionId: string
    treeNumber: number
    dap: number | null
    totalHeight: number | null
    wasPruned: boolean
    pruningHeight: number | null
    quality: $Enums.Calidad | null
    observation: string | null
    createdAt: Date
    updatedAt: Date
    _count: ArbolCountAggregateOutputType | null
    _avg: ArbolAvgAggregateOutputType | null
    _sum: ArbolSumAggregateOutputType | null
    _min: ArbolMinAggregateOutputType | null
    _max: ArbolMaxAggregateOutputType | null
  }

  type GetArbolGroupByPayload<T extends ArbolGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArbolGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArbolGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArbolGroupByOutputType[P]>
            : GetScalarType<T[P], ArbolGroupByOutputType[P]>
        }
      >
    >


  export type ArbolSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inspectionId?: boolean
    treeNumber?: boolean
    dap?: boolean
    totalHeight?: boolean
    wasPruned?: boolean
    pruningHeight?: boolean
    quality?: boolean
    observation?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["arbol"]>

  export type ArbolSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inspectionId?: boolean
    treeNumber?: boolean
    dap?: boolean
    totalHeight?: boolean
    wasPruned?: boolean
    pruningHeight?: boolean
    quality?: boolean
    observation?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["arbol"]>

  export type ArbolSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inspectionId?: boolean
    treeNumber?: boolean
    dap?: boolean
    totalHeight?: boolean
    wasPruned?: boolean
    pruningHeight?: boolean
    quality?: boolean
    observation?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["arbol"]>

  export type ArbolSelectScalar = {
    id?: boolean
    inspectionId?: boolean
    treeNumber?: boolean
    dap?: boolean
    totalHeight?: boolean
    wasPruned?: boolean
    pruningHeight?: boolean
    quality?: boolean
    observation?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ArbolOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "inspectionId" | "treeNumber" | "dap" | "totalHeight" | "wasPruned" | "pruningHeight" | "quality" | "observation" | "createdAt" | "updatedAt", ExtArgs["result"]["arbol"]>
  export type ArbolInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }
  export type ArbolIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }
  export type ArbolIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inspection?: boolean | InspeccionDefaultArgs<ExtArgs>
  }

  export type $ArbolPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Arbol"
    objects: {
      inspection: Prisma.$InspeccionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      inspectionId: string
      treeNumber: number
      dap: number | null
      totalHeight: number | null
      wasPruned: boolean
      pruningHeight: number | null
      quality: $Enums.Calidad | null
      observation: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["arbol"]>
    composites: {}
  }

  type ArbolGetPayload<S extends boolean | null | undefined | ArbolDefaultArgs> = $Result.GetResult<Prisma.$ArbolPayload, S>

  type ArbolCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArbolFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArbolCountAggregateInputType | true
    }

  export interface ArbolDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Arbol'], meta: { name: 'Arbol' } }
    /**
     * Find zero or one Arbol that matches the filter.
     * @param {ArbolFindUniqueArgs} args - Arguments to find a Arbol
     * @example
     * // Get one Arbol
     * const arbol = await prisma.arbol.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArbolFindUniqueArgs>(args: SelectSubset<T, ArbolFindUniqueArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Arbol that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArbolFindUniqueOrThrowArgs} args - Arguments to find a Arbol
     * @example
     * // Get one Arbol
     * const arbol = await prisma.arbol.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArbolFindUniqueOrThrowArgs>(args: SelectSubset<T, ArbolFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Arbol that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolFindFirstArgs} args - Arguments to find a Arbol
     * @example
     * // Get one Arbol
     * const arbol = await prisma.arbol.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArbolFindFirstArgs>(args?: SelectSubset<T, ArbolFindFirstArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Arbol that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolFindFirstOrThrowArgs} args - Arguments to find a Arbol
     * @example
     * // Get one Arbol
     * const arbol = await prisma.arbol.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArbolFindFirstOrThrowArgs>(args?: SelectSubset<T, ArbolFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Arbols that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Arbols
     * const arbols = await prisma.arbol.findMany()
     * 
     * // Get first 10 Arbols
     * const arbols = await prisma.arbol.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const arbolWithIdOnly = await prisma.arbol.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArbolFindManyArgs>(args?: SelectSubset<T, ArbolFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Arbol.
     * @param {ArbolCreateArgs} args - Arguments to create a Arbol.
     * @example
     * // Create one Arbol
     * const Arbol = await prisma.arbol.create({
     *   data: {
     *     // ... data to create a Arbol
     *   }
     * })
     * 
     */
    create<T extends ArbolCreateArgs>(args: SelectSubset<T, ArbolCreateArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Arbols.
     * @param {ArbolCreateManyArgs} args - Arguments to create many Arbols.
     * @example
     * // Create many Arbols
     * const arbol = await prisma.arbol.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArbolCreateManyArgs>(args?: SelectSubset<T, ArbolCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Arbols and returns the data saved in the database.
     * @param {ArbolCreateManyAndReturnArgs} args - Arguments to create many Arbols.
     * @example
     * // Create many Arbols
     * const arbol = await prisma.arbol.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Arbols and only return the `id`
     * const arbolWithIdOnly = await prisma.arbol.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArbolCreateManyAndReturnArgs>(args?: SelectSubset<T, ArbolCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Arbol.
     * @param {ArbolDeleteArgs} args - Arguments to delete one Arbol.
     * @example
     * // Delete one Arbol
     * const Arbol = await prisma.arbol.delete({
     *   where: {
     *     // ... filter to delete one Arbol
     *   }
     * })
     * 
     */
    delete<T extends ArbolDeleteArgs>(args: SelectSubset<T, ArbolDeleteArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Arbol.
     * @param {ArbolUpdateArgs} args - Arguments to update one Arbol.
     * @example
     * // Update one Arbol
     * const arbol = await prisma.arbol.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArbolUpdateArgs>(args: SelectSubset<T, ArbolUpdateArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Arbols.
     * @param {ArbolDeleteManyArgs} args - Arguments to filter Arbols to delete.
     * @example
     * // Delete a few Arbols
     * const { count } = await prisma.arbol.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArbolDeleteManyArgs>(args?: SelectSubset<T, ArbolDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Arbols.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Arbols
     * const arbol = await prisma.arbol.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArbolUpdateManyArgs>(args: SelectSubset<T, ArbolUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Arbols and returns the data updated in the database.
     * @param {ArbolUpdateManyAndReturnArgs} args - Arguments to update many Arbols.
     * @example
     * // Update many Arbols
     * const arbol = await prisma.arbol.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Arbols and only return the `id`
     * const arbolWithIdOnly = await prisma.arbol.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArbolUpdateManyAndReturnArgs>(args: SelectSubset<T, ArbolUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Arbol.
     * @param {ArbolUpsertArgs} args - Arguments to update or create a Arbol.
     * @example
     * // Update or create a Arbol
     * const arbol = await prisma.arbol.upsert({
     *   create: {
     *     // ... data to create a Arbol
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Arbol we want to update
     *   }
     * })
     */
    upsert<T extends ArbolUpsertArgs>(args: SelectSubset<T, ArbolUpsertArgs<ExtArgs>>): Prisma__ArbolClient<$Result.GetResult<Prisma.$ArbolPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Arbols.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolCountArgs} args - Arguments to filter Arbols to count.
     * @example
     * // Count the number of Arbols
     * const count = await prisma.arbol.count({
     *   where: {
     *     // ... the filter for the Arbols we want to count
     *   }
     * })
    **/
    count<T extends ArbolCountArgs>(
      args?: Subset<T, ArbolCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArbolCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Arbol.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArbolAggregateArgs>(args: Subset<T, ArbolAggregateArgs>): Prisma.PrismaPromise<GetArbolAggregateType<T>>

    /**
     * Group by Arbol.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbolGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArbolGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArbolGroupByArgs['orderBy'] }
        : { orderBy?: ArbolGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArbolGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArbolGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Arbol model
   */
  readonly fields: ArbolFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Arbol.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArbolClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inspection<T extends InspeccionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InspeccionDefaultArgs<ExtArgs>>): Prisma__InspeccionClient<$Result.GetResult<Prisma.$InspeccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Arbol model
   */
  interface ArbolFieldRefs {
    readonly id: FieldRef<"Arbol", 'String'>
    readonly inspectionId: FieldRef<"Arbol", 'String'>
    readonly treeNumber: FieldRef<"Arbol", 'Int'>
    readonly dap: FieldRef<"Arbol", 'Float'>
    readonly totalHeight: FieldRef<"Arbol", 'Float'>
    readonly wasPruned: FieldRef<"Arbol", 'Boolean'>
    readonly pruningHeight: FieldRef<"Arbol", 'Float'>
    readonly quality: FieldRef<"Arbol", 'Calidad'>
    readonly observation: FieldRef<"Arbol", 'String'>
    readonly createdAt: FieldRef<"Arbol", 'DateTime'>
    readonly updatedAt: FieldRef<"Arbol", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Arbol findUnique
   */
  export type ArbolFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter, which Arbol to fetch.
     */
    where: ArbolWhereUniqueInput
  }

  /**
   * Arbol findUniqueOrThrow
   */
  export type ArbolFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter, which Arbol to fetch.
     */
    where: ArbolWhereUniqueInput
  }

  /**
   * Arbol findFirst
   */
  export type ArbolFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter, which Arbol to fetch.
     */
    where?: ArbolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arbols to fetch.
     */
    orderBy?: ArbolOrderByWithRelationInput | ArbolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Arbols.
     */
    cursor?: ArbolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arbols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arbols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Arbols.
     */
    distinct?: ArbolScalarFieldEnum | ArbolScalarFieldEnum[]
  }

  /**
   * Arbol findFirstOrThrow
   */
  export type ArbolFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter, which Arbol to fetch.
     */
    where?: ArbolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arbols to fetch.
     */
    orderBy?: ArbolOrderByWithRelationInput | ArbolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Arbols.
     */
    cursor?: ArbolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arbols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arbols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Arbols.
     */
    distinct?: ArbolScalarFieldEnum | ArbolScalarFieldEnum[]
  }

  /**
   * Arbol findMany
   */
  export type ArbolFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter, which Arbols to fetch.
     */
    where?: ArbolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arbols to fetch.
     */
    orderBy?: ArbolOrderByWithRelationInput | ArbolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Arbols.
     */
    cursor?: ArbolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arbols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arbols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Arbols.
     */
    distinct?: ArbolScalarFieldEnum | ArbolScalarFieldEnum[]
  }

  /**
   * Arbol create
   */
  export type ArbolCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * The data needed to create a Arbol.
     */
    data: XOR<ArbolCreateInput, ArbolUncheckedCreateInput>
  }

  /**
   * Arbol createMany
   */
  export type ArbolCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Arbols.
     */
    data: ArbolCreateManyInput | ArbolCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Arbol createManyAndReturn
   */
  export type ArbolCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * The data used to create many Arbols.
     */
    data: ArbolCreateManyInput | ArbolCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Arbol update
   */
  export type ArbolUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * The data needed to update a Arbol.
     */
    data: XOR<ArbolUpdateInput, ArbolUncheckedUpdateInput>
    /**
     * Choose, which Arbol to update.
     */
    where: ArbolWhereUniqueInput
  }

  /**
   * Arbol updateMany
   */
  export type ArbolUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Arbols.
     */
    data: XOR<ArbolUpdateManyMutationInput, ArbolUncheckedUpdateManyInput>
    /**
     * Filter which Arbols to update
     */
    where?: ArbolWhereInput
    /**
     * Limit how many Arbols to update.
     */
    limit?: number
  }

  /**
   * Arbol updateManyAndReturn
   */
  export type ArbolUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * The data used to update Arbols.
     */
    data: XOR<ArbolUpdateManyMutationInput, ArbolUncheckedUpdateManyInput>
    /**
     * Filter which Arbols to update
     */
    where?: ArbolWhereInput
    /**
     * Limit how many Arbols to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Arbol upsert
   */
  export type ArbolUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * The filter to search for the Arbol to update in case it exists.
     */
    where: ArbolWhereUniqueInput
    /**
     * In case the Arbol found by the `where` argument doesn't exist, create a new Arbol with this data.
     */
    create: XOR<ArbolCreateInput, ArbolUncheckedCreateInput>
    /**
     * In case the Arbol was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArbolUpdateInput, ArbolUncheckedUpdateInput>
  }

  /**
   * Arbol delete
   */
  export type ArbolDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
    /**
     * Filter which Arbol to delete.
     */
    where: ArbolWhereUniqueInput
  }

  /**
   * Arbol deleteMany
   */
  export type ArbolDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Arbols to delete
     */
    where?: ArbolWhereInput
    /**
     * Limit how many Arbols to delete.
     */
    limit?: number
  }

  /**
   * Arbol without action
   */
  export type ArbolDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arbol
     */
    select?: ArbolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arbol
     */
    omit?: ArbolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbolInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CampoScalarFieldEnum: {
    id: 'id',
    name: 'name',
    company: 'company',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CampoScalarFieldEnum = (typeof CampoScalarFieldEnum)[keyof typeof CampoScalarFieldEnum]


  export const InspeccionScalarFieldEnum: {
    id: 'id',
    fieldId: 'fieldId',
    lot: 'lot',
    species: 'species',
    plantingYear: 'plantingYear',
    parcel: 'parcel',
    parcelArea: 'parcelArea',
    inspectionDate: 'inspectionDate',
    inspector: 'inspector',
    observations: 'observations',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InspeccionScalarFieldEnum = (typeof InspeccionScalarFieldEnum)[keyof typeof InspeccionScalarFieldEnum]


  export const ArbolScalarFieldEnum: {
    id: 'id',
    inspectionId: 'inspectionId',
    treeNumber: 'treeNumber',
    dap: 'dap',
    totalHeight: 'totalHeight',
    wasPruned: 'wasPruned',
    pruningHeight: 'pruningHeight',
    quality: 'quality',
    observation: 'observation',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ArbolScalarFieldEnum = (typeof ArbolScalarFieldEnum)[keyof typeof ArbolScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Calidad'
   */
  export type EnumCalidadFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Calidad'>
    


  /**
   * Reference to a field of type 'Calidad[]'
   */
  export type ListEnumCalidadFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Calidad[]'>
    
  /**
   * Deep Input Types
   */


  export type CampoWhereInput = {
    AND?: CampoWhereInput | CampoWhereInput[]
    OR?: CampoWhereInput[]
    NOT?: CampoWhereInput | CampoWhereInput[]
    id?: StringFilter<"Campo"> | string
    name?: StringFilter<"Campo"> | string
    company?: StringNullableFilter<"Campo"> | string | null
    createdAt?: DateTimeFilter<"Campo"> | Date | string
    updatedAt?: DateTimeFilter<"Campo"> | Date | string
    inspections?: InspeccionListRelationFilter
  }

  export type CampoOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    company?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inspections?: InspeccionOrderByRelationAggregateInput
  }

  export type CampoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CampoWhereInput | CampoWhereInput[]
    OR?: CampoWhereInput[]
    NOT?: CampoWhereInput | CampoWhereInput[]
    name?: StringFilter<"Campo"> | string
    company?: StringNullableFilter<"Campo"> | string | null
    createdAt?: DateTimeFilter<"Campo"> | Date | string
    updatedAt?: DateTimeFilter<"Campo"> | Date | string
    inspections?: InspeccionListRelationFilter
  }, "id">

  export type CampoOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    company?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CampoCountOrderByAggregateInput
    _max?: CampoMaxOrderByAggregateInput
    _min?: CampoMinOrderByAggregateInput
  }

  export type CampoScalarWhereWithAggregatesInput = {
    AND?: CampoScalarWhereWithAggregatesInput | CampoScalarWhereWithAggregatesInput[]
    OR?: CampoScalarWhereWithAggregatesInput[]
    NOT?: CampoScalarWhereWithAggregatesInput | CampoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Campo"> | string
    name?: StringWithAggregatesFilter<"Campo"> | string
    company?: StringNullableWithAggregatesFilter<"Campo"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Campo"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Campo"> | Date | string
  }

  export type InspeccionWhereInput = {
    AND?: InspeccionWhereInput | InspeccionWhereInput[]
    OR?: InspeccionWhereInput[]
    NOT?: InspeccionWhereInput | InspeccionWhereInput[]
    id?: StringFilter<"Inspeccion"> | string
    fieldId?: StringFilter<"Inspeccion"> | string
    lot?: StringFilter<"Inspeccion"> | string
    species?: StringFilter<"Inspeccion"> | string
    plantingYear?: IntFilter<"Inspeccion"> | number
    parcel?: IntFilter<"Inspeccion"> | number
    parcelArea?: FloatFilter<"Inspeccion"> | number
    inspectionDate?: DateTimeFilter<"Inspeccion"> | Date | string
    inspector?: StringNullableFilter<"Inspeccion"> | string | null
    observations?: StringNullableFilter<"Inspeccion"> | string | null
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
    field?: XOR<CampoScalarRelationFilter, CampoWhereInput>
    trees?: ArbolListRelationFilter
  }

  export type InspeccionOrderByWithRelationInput = {
    id?: SortOrder
    fieldId?: SortOrder
    lot?: SortOrder
    species?: SortOrder
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
    inspectionDate?: SortOrder
    inspector?: SortOrderInput | SortOrder
    observations?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    field?: CampoOrderByWithRelationInput
    trees?: ArbolOrderByRelationAggregateInput
  }

  export type InspeccionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InspeccionWhereInput | InspeccionWhereInput[]
    OR?: InspeccionWhereInput[]
    NOT?: InspeccionWhereInput | InspeccionWhereInput[]
    fieldId?: StringFilter<"Inspeccion"> | string
    lot?: StringFilter<"Inspeccion"> | string
    species?: StringFilter<"Inspeccion"> | string
    plantingYear?: IntFilter<"Inspeccion"> | number
    parcel?: IntFilter<"Inspeccion"> | number
    parcelArea?: FloatFilter<"Inspeccion"> | number
    inspectionDate?: DateTimeFilter<"Inspeccion"> | Date | string
    inspector?: StringNullableFilter<"Inspeccion"> | string | null
    observations?: StringNullableFilter<"Inspeccion"> | string | null
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
    field?: XOR<CampoScalarRelationFilter, CampoWhereInput>
    trees?: ArbolListRelationFilter
  }, "id">

  export type InspeccionOrderByWithAggregationInput = {
    id?: SortOrder
    fieldId?: SortOrder
    lot?: SortOrder
    species?: SortOrder
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
    inspectionDate?: SortOrder
    inspector?: SortOrderInput | SortOrder
    observations?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InspeccionCountOrderByAggregateInput
    _avg?: InspeccionAvgOrderByAggregateInput
    _max?: InspeccionMaxOrderByAggregateInput
    _min?: InspeccionMinOrderByAggregateInput
    _sum?: InspeccionSumOrderByAggregateInput
  }

  export type InspeccionScalarWhereWithAggregatesInput = {
    AND?: InspeccionScalarWhereWithAggregatesInput | InspeccionScalarWhereWithAggregatesInput[]
    OR?: InspeccionScalarWhereWithAggregatesInput[]
    NOT?: InspeccionScalarWhereWithAggregatesInput | InspeccionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Inspeccion"> | string
    fieldId?: StringWithAggregatesFilter<"Inspeccion"> | string
    lot?: StringWithAggregatesFilter<"Inspeccion"> | string
    species?: StringWithAggregatesFilter<"Inspeccion"> | string
    plantingYear?: IntWithAggregatesFilter<"Inspeccion"> | number
    parcel?: IntWithAggregatesFilter<"Inspeccion"> | number
    parcelArea?: FloatWithAggregatesFilter<"Inspeccion"> | number
    inspectionDate?: DateTimeWithAggregatesFilter<"Inspeccion"> | Date | string
    inspector?: StringNullableWithAggregatesFilter<"Inspeccion"> | string | null
    observations?: StringNullableWithAggregatesFilter<"Inspeccion"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Inspeccion"> | Date | string
  }

  export type ArbolWhereInput = {
    AND?: ArbolWhereInput | ArbolWhereInput[]
    OR?: ArbolWhereInput[]
    NOT?: ArbolWhereInput | ArbolWhereInput[]
    id?: StringFilter<"Arbol"> | string
    inspectionId?: StringFilter<"Arbol"> | string
    treeNumber?: IntFilter<"Arbol"> | number
    dap?: FloatNullableFilter<"Arbol"> | number | null
    totalHeight?: FloatNullableFilter<"Arbol"> | number | null
    wasPruned?: BoolFilter<"Arbol"> | boolean
    pruningHeight?: FloatNullableFilter<"Arbol"> | number | null
    quality?: EnumCalidadNullableFilter<"Arbol"> | $Enums.Calidad | null
    observation?: StringNullableFilter<"Arbol"> | string | null
    createdAt?: DateTimeFilter<"Arbol"> | Date | string
    updatedAt?: DateTimeFilter<"Arbol"> | Date | string
    inspection?: XOR<InspeccionScalarRelationFilter, InspeccionWhereInput>
  }

  export type ArbolOrderByWithRelationInput = {
    id?: SortOrder
    inspectionId?: SortOrder
    treeNumber?: SortOrder
    dap?: SortOrderInput | SortOrder
    totalHeight?: SortOrderInput | SortOrder
    wasPruned?: SortOrder
    pruningHeight?: SortOrderInput | SortOrder
    quality?: SortOrderInput | SortOrder
    observation?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inspection?: InspeccionOrderByWithRelationInput
  }

  export type ArbolWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArbolWhereInput | ArbolWhereInput[]
    OR?: ArbolWhereInput[]
    NOT?: ArbolWhereInput | ArbolWhereInput[]
    inspectionId?: StringFilter<"Arbol"> | string
    treeNumber?: IntFilter<"Arbol"> | number
    dap?: FloatNullableFilter<"Arbol"> | number | null
    totalHeight?: FloatNullableFilter<"Arbol"> | number | null
    wasPruned?: BoolFilter<"Arbol"> | boolean
    pruningHeight?: FloatNullableFilter<"Arbol"> | number | null
    quality?: EnumCalidadNullableFilter<"Arbol"> | $Enums.Calidad | null
    observation?: StringNullableFilter<"Arbol"> | string | null
    createdAt?: DateTimeFilter<"Arbol"> | Date | string
    updatedAt?: DateTimeFilter<"Arbol"> | Date | string
    inspection?: XOR<InspeccionScalarRelationFilter, InspeccionWhereInput>
  }, "id">

  export type ArbolOrderByWithAggregationInput = {
    id?: SortOrder
    inspectionId?: SortOrder
    treeNumber?: SortOrder
    dap?: SortOrderInput | SortOrder
    totalHeight?: SortOrderInput | SortOrder
    wasPruned?: SortOrder
    pruningHeight?: SortOrderInput | SortOrder
    quality?: SortOrderInput | SortOrder
    observation?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ArbolCountOrderByAggregateInput
    _avg?: ArbolAvgOrderByAggregateInput
    _max?: ArbolMaxOrderByAggregateInput
    _min?: ArbolMinOrderByAggregateInput
    _sum?: ArbolSumOrderByAggregateInput
  }

  export type ArbolScalarWhereWithAggregatesInput = {
    AND?: ArbolScalarWhereWithAggregatesInput | ArbolScalarWhereWithAggregatesInput[]
    OR?: ArbolScalarWhereWithAggregatesInput[]
    NOT?: ArbolScalarWhereWithAggregatesInput | ArbolScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Arbol"> | string
    inspectionId?: StringWithAggregatesFilter<"Arbol"> | string
    treeNumber?: IntWithAggregatesFilter<"Arbol"> | number
    dap?: FloatNullableWithAggregatesFilter<"Arbol"> | number | null
    totalHeight?: FloatNullableWithAggregatesFilter<"Arbol"> | number | null
    wasPruned?: BoolWithAggregatesFilter<"Arbol"> | boolean
    pruningHeight?: FloatNullableWithAggregatesFilter<"Arbol"> | number | null
    quality?: EnumCalidadNullableWithAggregatesFilter<"Arbol"> | $Enums.Calidad | null
    observation?: StringNullableWithAggregatesFilter<"Arbol"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Arbol"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Arbol"> | Date | string
  }

  export type CampoCreateInput = {
    id?: string
    name: string
    company?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inspections?: InspeccionCreateNestedManyWithoutFieldInput
  }

  export type CampoUncheckedCreateInput = {
    id?: string
    name: string
    company?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inspections?: InspeccionUncheckedCreateNestedManyWithoutFieldInput
  }

  export type CampoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspections?: InspeccionUpdateManyWithoutFieldNestedInput
  }

  export type CampoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspections?: InspeccionUncheckedUpdateManyWithoutFieldNestedInput
  }

  export type CampoCreateManyInput = {
    id?: string
    name: string
    company?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CampoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InspeccionCreateInput = {
    id?: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    field: CampoCreateNestedOneWithoutInspectionsInput
    trees?: ArbolCreateNestedManyWithoutInspectionInput
  }

  export type InspeccionUncheckedCreateInput = {
    id?: string
    fieldId: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    trees?: ArbolUncheckedCreateNestedManyWithoutInspectionInput
  }

  export type InspeccionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    field?: CampoUpdateOneRequiredWithoutInspectionsNestedInput
    trees?: ArbolUpdateManyWithoutInspectionNestedInput
  }

  export type InspeccionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fieldId?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trees?: ArbolUncheckedUpdateManyWithoutInspectionNestedInput
  }

  export type InspeccionCreateManyInput = {
    id?: string
    fieldId: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InspeccionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fieldId?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolCreateInput = {
    id?: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inspection: InspeccionCreateNestedOneWithoutTreesInput
  }

  export type ArbolUncheckedCreateInput = {
    id?: string
    inspectionId: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArbolUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inspection?: InspeccionUpdateOneRequiredWithoutTreesNestedInput
  }

  export type ArbolUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    inspectionId?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolCreateManyInput = {
    id?: string
    inspectionId: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArbolUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    inspectionId?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type InspeccionListRelationFilter = {
    every?: InspeccionWhereInput
    some?: InspeccionWhereInput
    none?: InspeccionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type InspeccionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CampoCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    company?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CampoMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    company?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CampoMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    company?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type CampoScalarRelationFilter = {
    is?: CampoWhereInput
    isNot?: CampoWhereInput
  }

  export type ArbolListRelationFilter = {
    every?: ArbolWhereInput
    some?: ArbolWhereInput
    none?: ArbolWhereInput
  }

  export type ArbolOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InspeccionCountOrderByAggregateInput = {
    id?: SortOrder
    fieldId?: SortOrder
    lot?: SortOrder
    species?: SortOrder
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
    inspectionDate?: SortOrder
    inspector?: SortOrder
    observations?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionAvgOrderByAggregateInput = {
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
  }

  export type InspeccionMaxOrderByAggregateInput = {
    id?: SortOrder
    fieldId?: SortOrder
    lot?: SortOrder
    species?: SortOrder
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
    inspectionDate?: SortOrder
    inspector?: SortOrder
    observations?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionMinOrderByAggregateInput = {
    id?: SortOrder
    fieldId?: SortOrder
    lot?: SortOrder
    species?: SortOrder
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
    inspectionDate?: SortOrder
    inspector?: SortOrder
    observations?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InspeccionSumOrderByAggregateInput = {
    plantingYear?: SortOrder
    parcel?: SortOrder
    parcelArea?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EnumCalidadNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Calidad | EnumCalidadFieldRefInput<$PrismaModel> | null
    in?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    not?: NestedEnumCalidadNullableFilter<$PrismaModel> | $Enums.Calidad | null
  }

  export type InspeccionScalarRelationFilter = {
    is?: InspeccionWhereInput
    isNot?: InspeccionWhereInput
  }

  export type ArbolCountOrderByAggregateInput = {
    id?: SortOrder
    inspectionId?: SortOrder
    treeNumber?: SortOrder
    dap?: SortOrder
    totalHeight?: SortOrder
    wasPruned?: SortOrder
    pruningHeight?: SortOrder
    quality?: SortOrder
    observation?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArbolAvgOrderByAggregateInput = {
    treeNumber?: SortOrder
    dap?: SortOrder
    totalHeight?: SortOrder
    pruningHeight?: SortOrder
  }

  export type ArbolMaxOrderByAggregateInput = {
    id?: SortOrder
    inspectionId?: SortOrder
    treeNumber?: SortOrder
    dap?: SortOrder
    totalHeight?: SortOrder
    wasPruned?: SortOrder
    pruningHeight?: SortOrder
    quality?: SortOrder
    observation?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArbolMinOrderByAggregateInput = {
    id?: SortOrder
    inspectionId?: SortOrder
    treeNumber?: SortOrder
    dap?: SortOrder
    totalHeight?: SortOrder
    wasPruned?: SortOrder
    pruningHeight?: SortOrder
    quality?: SortOrder
    observation?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArbolSumOrderByAggregateInput = {
    treeNumber?: SortOrder
    dap?: SortOrder
    totalHeight?: SortOrder
    pruningHeight?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumCalidadNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Calidad | EnumCalidadFieldRefInput<$PrismaModel> | null
    in?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    not?: NestedEnumCalidadNullableWithAggregatesFilter<$PrismaModel> | $Enums.Calidad | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumCalidadNullableFilter<$PrismaModel>
    _max?: NestedEnumCalidadNullableFilter<$PrismaModel>
  }

  export type InspeccionCreateNestedManyWithoutFieldInput = {
    create?: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput> | InspeccionCreateWithoutFieldInput[] | InspeccionUncheckedCreateWithoutFieldInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutFieldInput | InspeccionCreateOrConnectWithoutFieldInput[]
    createMany?: InspeccionCreateManyFieldInputEnvelope
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
  }

  export type InspeccionUncheckedCreateNestedManyWithoutFieldInput = {
    create?: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput> | InspeccionCreateWithoutFieldInput[] | InspeccionUncheckedCreateWithoutFieldInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutFieldInput | InspeccionCreateOrConnectWithoutFieldInput[]
    createMany?: InspeccionCreateManyFieldInputEnvelope
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type InspeccionUpdateManyWithoutFieldNestedInput = {
    create?: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput> | InspeccionCreateWithoutFieldInput[] | InspeccionUncheckedCreateWithoutFieldInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutFieldInput | InspeccionCreateOrConnectWithoutFieldInput[]
    upsert?: InspeccionUpsertWithWhereUniqueWithoutFieldInput | InspeccionUpsertWithWhereUniqueWithoutFieldInput[]
    createMany?: InspeccionCreateManyFieldInputEnvelope
    set?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    disconnect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    delete?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    update?: InspeccionUpdateWithWhereUniqueWithoutFieldInput | InspeccionUpdateWithWhereUniqueWithoutFieldInput[]
    updateMany?: InspeccionUpdateManyWithWhereWithoutFieldInput | InspeccionUpdateManyWithWhereWithoutFieldInput[]
    deleteMany?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
  }

  export type InspeccionUncheckedUpdateManyWithoutFieldNestedInput = {
    create?: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput> | InspeccionCreateWithoutFieldInput[] | InspeccionUncheckedCreateWithoutFieldInput[]
    connectOrCreate?: InspeccionCreateOrConnectWithoutFieldInput | InspeccionCreateOrConnectWithoutFieldInput[]
    upsert?: InspeccionUpsertWithWhereUniqueWithoutFieldInput | InspeccionUpsertWithWhereUniqueWithoutFieldInput[]
    createMany?: InspeccionCreateManyFieldInputEnvelope
    set?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    disconnect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    delete?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    connect?: InspeccionWhereUniqueInput | InspeccionWhereUniqueInput[]
    update?: InspeccionUpdateWithWhereUniqueWithoutFieldInput | InspeccionUpdateWithWhereUniqueWithoutFieldInput[]
    updateMany?: InspeccionUpdateManyWithWhereWithoutFieldInput | InspeccionUpdateManyWithWhereWithoutFieldInput[]
    deleteMany?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
  }

  export type CampoCreateNestedOneWithoutInspectionsInput = {
    create?: XOR<CampoCreateWithoutInspectionsInput, CampoUncheckedCreateWithoutInspectionsInput>
    connectOrCreate?: CampoCreateOrConnectWithoutInspectionsInput
    connect?: CampoWhereUniqueInput
  }

  export type ArbolCreateNestedManyWithoutInspectionInput = {
    create?: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput> | ArbolCreateWithoutInspectionInput[] | ArbolUncheckedCreateWithoutInspectionInput[]
    connectOrCreate?: ArbolCreateOrConnectWithoutInspectionInput | ArbolCreateOrConnectWithoutInspectionInput[]
    createMany?: ArbolCreateManyInspectionInputEnvelope
    connect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
  }

  export type ArbolUncheckedCreateNestedManyWithoutInspectionInput = {
    create?: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput> | ArbolCreateWithoutInspectionInput[] | ArbolUncheckedCreateWithoutInspectionInput[]
    connectOrCreate?: ArbolCreateOrConnectWithoutInspectionInput | ArbolCreateOrConnectWithoutInspectionInput[]
    createMany?: ArbolCreateManyInspectionInputEnvelope
    connect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CampoUpdateOneRequiredWithoutInspectionsNestedInput = {
    create?: XOR<CampoCreateWithoutInspectionsInput, CampoUncheckedCreateWithoutInspectionsInput>
    connectOrCreate?: CampoCreateOrConnectWithoutInspectionsInput
    upsert?: CampoUpsertWithoutInspectionsInput
    connect?: CampoWhereUniqueInput
    update?: XOR<XOR<CampoUpdateToOneWithWhereWithoutInspectionsInput, CampoUpdateWithoutInspectionsInput>, CampoUncheckedUpdateWithoutInspectionsInput>
  }

  export type ArbolUpdateManyWithoutInspectionNestedInput = {
    create?: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput> | ArbolCreateWithoutInspectionInput[] | ArbolUncheckedCreateWithoutInspectionInput[]
    connectOrCreate?: ArbolCreateOrConnectWithoutInspectionInput | ArbolCreateOrConnectWithoutInspectionInput[]
    upsert?: ArbolUpsertWithWhereUniqueWithoutInspectionInput | ArbolUpsertWithWhereUniqueWithoutInspectionInput[]
    createMany?: ArbolCreateManyInspectionInputEnvelope
    set?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    disconnect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    delete?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    connect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    update?: ArbolUpdateWithWhereUniqueWithoutInspectionInput | ArbolUpdateWithWhereUniqueWithoutInspectionInput[]
    updateMany?: ArbolUpdateManyWithWhereWithoutInspectionInput | ArbolUpdateManyWithWhereWithoutInspectionInput[]
    deleteMany?: ArbolScalarWhereInput | ArbolScalarWhereInput[]
  }

  export type ArbolUncheckedUpdateManyWithoutInspectionNestedInput = {
    create?: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput> | ArbolCreateWithoutInspectionInput[] | ArbolUncheckedCreateWithoutInspectionInput[]
    connectOrCreate?: ArbolCreateOrConnectWithoutInspectionInput | ArbolCreateOrConnectWithoutInspectionInput[]
    upsert?: ArbolUpsertWithWhereUniqueWithoutInspectionInput | ArbolUpsertWithWhereUniqueWithoutInspectionInput[]
    createMany?: ArbolCreateManyInspectionInputEnvelope
    set?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    disconnect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    delete?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    connect?: ArbolWhereUniqueInput | ArbolWhereUniqueInput[]
    update?: ArbolUpdateWithWhereUniqueWithoutInspectionInput | ArbolUpdateWithWhereUniqueWithoutInspectionInput[]
    updateMany?: ArbolUpdateManyWithWhereWithoutInspectionInput | ArbolUpdateManyWithWhereWithoutInspectionInput[]
    deleteMany?: ArbolScalarWhereInput | ArbolScalarWhereInput[]
  }

  export type InspeccionCreateNestedOneWithoutTreesInput = {
    create?: XOR<InspeccionCreateWithoutTreesInput, InspeccionUncheckedCreateWithoutTreesInput>
    connectOrCreate?: InspeccionCreateOrConnectWithoutTreesInput
    connect?: InspeccionWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableEnumCalidadFieldUpdateOperationsInput = {
    set?: $Enums.Calidad | null
  }

  export type InspeccionUpdateOneRequiredWithoutTreesNestedInput = {
    create?: XOR<InspeccionCreateWithoutTreesInput, InspeccionUncheckedCreateWithoutTreesInput>
    connectOrCreate?: InspeccionCreateOrConnectWithoutTreesInput
    upsert?: InspeccionUpsertWithoutTreesInput
    connect?: InspeccionWhereUniqueInput
    update?: XOR<XOR<InspeccionUpdateToOneWithWhereWithoutTreesInput, InspeccionUpdateWithoutTreesInput>, InspeccionUncheckedUpdateWithoutTreesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumCalidadNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Calidad | EnumCalidadFieldRefInput<$PrismaModel> | null
    in?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    not?: NestedEnumCalidadNullableFilter<$PrismaModel> | $Enums.Calidad | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumCalidadNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Calidad | EnumCalidadFieldRefInput<$PrismaModel> | null
    in?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.Calidad[] | ListEnumCalidadFieldRefInput<$PrismaModel> | null
    not?: NestedEnumCalidadNullableWithAggregatesFilter<$PrismaModel> | $Enums.Calidad | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumCalidadNullableFilter<$PrismaModel>
    _max?: NestedEnumCalidadNullableFilter<$PrismaModel>
  }

  export type InspeccionCreateWithoutFieldInput = {
    id?: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    trees?: ArbolCreateNestedManyWithoutInspectionInput
  }

  export type InspeccionUncheckedCreateWithoutFieldInput = {
    id?: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    trees?: ArbolUncheckedCreateNestedManyWithoutInspectionInput
  }

  export type InspeccionCreateOrConnectWithoutFieldInput = {
    where: InspeccionWhereUniqueInput
    create: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput>
  }

  export type InspeccionCreateManyFieldInputEnvelope = {
    data: InspeccionCreateManyFieldInput | InspeccionCreateManyFieldInput[]
    skipDuplicates?: boolean
  }

  export type InspeccionUpsertWithWhereUniqueWithoutFieldInput = {
    where: InspeccionWhereUniqueInput
    update: XOR<InspeccionUpdateWithoutFieldInput, InspeccionUncheckedUpdateWithoutFieldInput>
    create: XOR<InspeccionCreateWithoutFieldInput, InspeccionUncheckedCreateWithoutFieldInput>
  }

  export type InspeccionUpdateWithWhereUniqueWithoutFieldInput = {
    where: InspeccionWhereUniqueInput
    data: XOR<InspeccionUpdateWithoutFieldInput, InspeccionUncheckedUpdateWithoutFieldInput>
  }

  export type InspeccionUpdateManyWithWhereWithoutFieldInput = {
    where: InspeccionScalarWhereInput
    data: XOR<InspeccionUpdateManyMutationInput, InspeccionUncheckedUpdateManyWithoutFieldInput>
  }

  export type InspeccionScalarWhereInput = {
    AND?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
    OR?: InspeccionScalarWhereInput[]
    NOT?: InspeccionScalarWhereInput | InspeccionScalarWhereInput[]
    id?: StringFilter<"Inspeccion"> | string
    fieldId?: StringFilter<"Inspeccion"> | string
    lot?: StringFilter<"Inspeccion"> | string
    species?: StringFilter<"Inspeccion"> | string
    plantingYear?: IntFilter<"Inspeccion"> | number
    parcel?: IntFilter<"Inspeccion"> | number
    parcelArea?: FloatFilter<"Inspeccion"> | number
    inspectionDate?: DateTimeFilter<"Inspeccion"> | Date | string
    inspector?: StringNullableFilter<"Inspeccion"> | string | null
    observations?: StringNullableFilter<"Inspeccion"> | string | null
    createdAt?: DateTimeFilter<"Inspeccion"> | Date | string
    updatedAt?: DateTimeFilter<"Inspeccion"> | Date | string
  }

  export type CampoCreateWithoutInspectionsInput = {
    id?: string
    name: string
    company?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CampoUncheckedCreateWithoutInspectionsInput = {
    id?: string
    name: string
    company?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CampoCreateOrConnectWithoutInspectionsInput = {
    where: CampoWhereUniqueInput
    create: XOR<CampoCreateWithoutInspectionsInput, CampoUncheckedCreateWithoutInspectionsInput>
  }

  export type ArbolCreateWithoutInspectionInput = {
    id?: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArbolUncheckedCreateWithoutInspectionInput = {
    id?: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArbolCreateOrConnectWithoutInspectionInput = {
    where: ArbolWhereUniqueInput
    create: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput>
  }

  export type ArbolCreateManyInspectionInputEnvelope = {
    data: ArbolCreateManyInspectionInput | ArbolCreateManyInspectionInput[]
    skipDuplicates?: boolean
  }

  export type CampoUpsertWithoutInspectionsInput = {
    update: XOR<CampoUpdateWithoutInspectionsInput, CampoUncheckedUpdateWithoutInspectionsInput>
    create: XOR<CampoCreateWithoutInspectionsInput, CampoUncheckedCreateWithoutInspectionsInput>
    where?: CampoWhereInput
  }

  export type CampoUpdateToOneWithWhereWithoutInspectionsInput = {
    where?: CampoWhereInput
    data: XOR<CampoUpdateWithoutInspectionsInput, CampoUncheckedUpdateWithoutInspectionsInput>
  }

  export type CampoUpdateWithoutInspectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CampoUncheckedUpdateWithoutInspectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolUpsertWithWhereUniqueWithoutInspectionInput = {
    where: ArbolWhereUniqueInput
    update: XOR<ArbolUpdateWithoutInspectionInput, ArbolUncheckedUpdateWithoutInspectionInput>
    create: XOR<ArbolCreateWithoutInspectionInput, ArbolUncheckedCreateWithoutInspectionInput>
  }

  export type ArbolUpdateWithWhereUniqueWithoutInspectionInput = {
    where: ArbolWhereUniqueInput
    data: XOR<ArbolUpdateWithoutInspectionInput, ArbolUncheckedUpdateWithoutInspectionInput>
  }

  export type ArbolUpdateManyWithWhereWithoutInspectionInput = {
    where: ArbolScalarWhereInput
    data: XOR<ArbolUpdateManyMutationInput, ArbolUncheckedUpdateManyWithoutInspectionInput>
  }

  export type ArbolScalarWhereInput = {
    AND?: ArbolScalarWhereInput | ArbolScalarWhereInput[]
    OR?: ArbolScalarWhereInput[]
    NOT?: ArbolScalarWhereInput | ArbolScalarWhereInput[]
    id?: StringFilter<"Arbol"> | string
    inspectionId?: StringFilter<"Arbol"> | string
    treeNumber?: IntFilter<"Arbol"> | number
    dap?: FloatNullableFilter<"Arbol"> | number | null
    totalHeight?: FloatNullableFilter<"Arbol"> | number | null
    wasPruned?: BoolFilter<"Arbol"> | boolean
    pruningHeight?: FloatNullableFilter<"Arbol"> | number | null
    quality?: EnumCalidadNullableFilter<"Arbol"> | $Enums.Calidad | null
    observation?: StringNullableFilter<"Arbol"> | string | null
    createdAt?: DateTimeFilter<"Arbol"> | Date | string
    updatedAt?: DateTimeFilter<"Arbol"> | Date | string
  }

  export type InspeccionCreateWithoutTreesInput = {
    id?: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    field: CampoCreateNestedOneWithoutInspectionsInput
  }

  export type InspeccionUncheckedCreateWithoutTreesInput = {
    id?: string
    fieldId: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionCreateOrConnectWithoutTreesInput = {
    where: InspeccionWhereUniqueInput
    create: XOR<InspeccionCreateWithoutTreesInput, InspeccionUncheckedCreateWithoutTreesInput>
  }

  export type InspeccionUpsertWithoutTreesInput = {
    update: XOR<InspeccionUpdateWithoutTreesInput, InspeccionUncheckedUpdateWithoutTreesInput>
    create: XOR<InspeccionCreateWithoutTreesInput, InspeccionUncheckedCreateWithoutTreesInput>
    where?: InspeccionWhereInput
  }

  export type InspeccionUpdateToOneWithWhereWithoutTreesInput = {
    where?: InspeccionWhereInput
    data: XOR<InspeccionUpdateWithoutTreesInput, InspeccionUncheckedUpdateWithoutTreesInput>
  }

  export type InspeccionUpdateWithoutTreesInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    field?: CampoUpdateOneRequiredWithoutInspectionsNestedInput
  }

  export type InspeccionUncheckedUpdateWithoutTreesInput = {
    id?: StringFieldUpdateOperationsInput | string
    fieldId?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InspeccionCreateManyFieldInput = {
    id?: string
    lot: string
    species: string
    plantingYear: number
    parcel: number
    parcelArea: number
    inspectionDate: Date | string
    inspector?: string | null
    observations?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InspeccionUpdateWithoutFieldInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trees?: ArbolUpdateManyWithoutInspectionNestedInput
  }

  export type InspeccionUncheckedUpdateWithoutFieldInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trees?: ArbolUncheckedUpdateManyWithoutInspectionNestedInput
  }

  export type InspeccionUncheckedUpdateManyWithoutFieldInput = {
    id?: StringFieldUpdateOperationsInput | string
    lot?: StringFieldUpdateOperationsInput | string
    species?: StringFieldUpdateOperationsInput | string
    plantingYear?: IntFieldUpdateOperationsInput | number
    parcel?: IntFieldUpdateOperationsInput | number
    parcelArea?: FloatFieldUpdateOperationsInput | number
    inspectionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolCreateManyInspectionInput = {
    id?: string
    treeNumber: number
    dap?: number | null
    totalHeight?: number | null
    wasPruned: boolean
    pruningHeight?: number | null
    quality?: $Enums.Calidad | null
    observation?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArbolUpdateWithoutInspectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolUncheckedUpdateWithoutInspectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbolUncheckedUpdateManyWithoutInspectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    treeNumber?: IntFieldUpdateOperationsInput | number
    dap?: NullableFloatFieldUpdateOperationsInput | number | null
    totalHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    wasPruned?: BoolFieldUpdateOperationsInput | boolean
    pruningHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumCalidadFieldUpdateOperationsInput | $Enums.Calidad | null
    observation?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}