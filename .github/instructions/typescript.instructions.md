# TypeScript 编码规范

## 目录
- [通用原则](#通用原则)
- [命名规范](#命名规范)
- [类型系统](#类型系统)
- [函数与方法](#函数与方法)
- [类与接口](#类与接口)
- [模块与导入](#模块与导入)
- [异步编程](#异步编程)
- [错误处理](#错误处理)
- [最佳实践](#最佳实践)

---

## 通用原则

### 1. 启用严格模式
始终在 `tsconfig.json` 中启用严格模式：

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### 2. 优先使用类型推断
让 TypeScript 自动推断类型，避免不必要的显式类型注解：

```typescript
// ✅ 好 - 类型推断
const count = 10
const name = 'John'
const users = ['Alice', 'Bob']

// ❌ 避免 - 冗余的类型注解
const count: number = 10
const name: string = 'John'
```

### 3. 避免使用 `any`
尽量避免使用 `any`，使用更具体的类型或 `unknown`：

```typescript
// ❌ 避免
function process(data: any) {
  return data.value
}

// ✅ 好
function process(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return (data as { value: string }).value
  }
}

// ✅ 更好 - 使用泛型
function process<T extends { value: string }>(data: T) {
  return data.value
}
```

---

## 命名规范

### 1. 变量和函数
使用 **camelCase** 命名：

```typescript
// ✅ 好
const userName = 'John'
const isActive = true
function getUserById(id: number) { }
```

### 2. 类和接口
使用 **PascalCase** 命名：

```typescript
// ✅ 好
class UserService { }
interface UserProfile { }
type RequestOptions = { }
```

### 3. 常量
使用 **UPPER_SNAKE_CASE** 命名：

```typescript
// ✅ 好
const MAX_RETRY_COUNT = 3
const API_BASE_URL = 'https://api.example.com'
const DEFAULT_TIMEOUT = 5000
```

### 4. 枚举
使用 **PascalCase** 命名枚举和枚举成员：

```typescript
// ✅ 好
enum UserRole {
  Admin = 'ADMIN',
  User = 'USER',
  Guest = 'GUEST'
}

enum HttpStatus {
  Ok = 200,
  NotFound = 404,
  ServerError = 500
}
```

### 5. 私有属性
使用 `#` 或 `private` 关键字，加 `_` 前缀（可选）：

```typescript
class User {
  #password: string // 私有字段
  private _token: string // 私有属性
  
  constructor(password: string) {
    this.#password = password
    this._token = ''
  }
}
```

---

## 类型系统

### 1. 接口 vs 类型别名

**接口**用于定义对象结构，支持扩展和合并：
```typescript
// ✅ 接口 - 用于对象结构
interface User {
  id: number
  name: string
}

interface Admin extends User {
  permissions: string[]
}
```

**类型别名**用于联合类型、交叉类型、原始类型：
```typescript
// ✅ 类型别名 - 用于复杂类型
type ID = string | number
type Status = 'pending' | 'approved' | 'rejected'
type UserWithTimestamp = User & { createdAt: Date }
```

### 2. 使用联合类型而非枚举（在适当情况下）

```typescript
// ✅ 好 - 字面量联合类型
type Direction = 'north' | 'south' | 'east' | 'west'

// 或使用 const 对象
const Direction = {
  North: 'north',
  South: 'south',
  East: 'east',
  West: 'west'
} as const

type Direction = typeof Direction[keyof typeof Direction]
```

### 3. 使用 `readonly` 保护不可变数据

```typescript
// ✅ 好
interface Config {
  readonly apiUrl: string
  readonly timeout: number
}

// 只读数组
const colors: readonly string[] = ['red', 'green', 'blue']
// colors.push('yellow') // 错误：无法修改
```

### 4. 使用工具类型

```typescript
// Partial - 所有属性变为可选
type PartialUser = Partial<User>

// Required - 所有属性变为必需
type RequiredUser = Required<User>

// Pick - 选择特定属性
type UserBasicInfo = Pick<User, 'id' | 'name'>

// Omit - 排除特定属性
type UserWithoutPassword = Omit<User, 'password'>

// Record - 创建键值对类型
type UserMap = Record<string, User>

// ReturnType - 获取函数返回类型
type Result = ReturnType<typeof someFunction>
```

### 5. 索引签名

```typescript
// ✅ 好 - 明确的索引签名
interface Dictionary {
  [key: string]: string | number
}

// ✅ 更好 - 使用 Record
type Dictionary = Record<string, string | number>

// ✅ 结合已知属性
interface Options {
  timeout: number
  [key: string]: unknown // 其他属性
}
```

---

## 函数与方法

### 1. 函数类型注解

```typescript
// ✅ 好 - 参数和返回值类型
function add(a: number, b: number): number {
  return a + b
}

// ✅ 箭头函数
const multiply = (a: number, b: number): number => a * b

// ✅ 函数类型
type MathOperation = (a: number, b: number) => number
const divide: MathOperation = (a, b) => a / b
```

### 2. 可选参数和默认参数

```typescript
// ✅ 好 - 可选参数放在最后
function greet(name: string, greeting?: string): string {
  return `${greeting ?? 'Hello'}, ${name}!`
}

// ✅ 好 - 使用默认参数
function createUser(name: string, role: string = 'user'): User {
  return { name, role }
}
```

### 3. 剩余参数

```typescript
// ✅ 好
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0)
}

// ✅ 类型化的剩余参数
function format(template: string, ...args: (string | number)[]): string {
  return template.replace(/{(\d+)}/g, (_, index) => String(args[index]))
}
```

### 4. 函数重载

```typescript
// ✅ 好 - 函数重载
function getValue(key: string): string
function getValue(key: number): number
function getValue(key: string | number): string | number {
  // 实现
  return typeof key === 'string' ? 'value' : 42
}
```

### 5. 泛型函数

```typescript
// ✅ 好 - 泛型函数
function identity<T>(value: T): T {
  return value
}

// ✅ 带约束的泛型
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

// ✅ 多个泛型参数
function map<T, U>(items: T[], fn: (item: T) => U): U[] {
  return items.map(fn)
}
```

---

## 类与接口

### 1. 类的定义

```typescript
// ✅ 好
class User {
  // 属性声明
  private id: number
  public name: string
  protected email: string
  readonly createdAt: Date

  constructor(id: number, name: string, email: string) {
    this.id = id
    this.name = name
    this.email = email
    this.createdAt = new Date()
  }

  // 方法
  public getName(): string {
    return this.name
  }

  // Getter 和 Setter
  get userId(): number {
    return this.id
  }

  set userName(value: string) {
    this.name = value
  }
}
```

### 2. 参数属性简写

```typescript
// ✅ 好 - 简洁的构造函数
class User {
  constructor(
    private id: number,
    public name: string,
    protected email: string,
    readonly createdAt: Date = new Date()
  ) {}
}
```

### 3. 抽象类

```typescript
// ✅ 好
abstract class Animal {
  constructor(protected name: string) {}

  abstract makeSound(): string

  move(): void {
    console.log(`${this.name} is moving`)
  }
}

class Dog extends Animal {
  makeSound(): string {
    return 'Woof!'
  }
}
```

### 4. 实现接口

```typescript
// ✅ 好
interface Drawable {
  draw(): void
}

interface Resizable {
  resize(width: number, height: number): void
}

class Rectangle implements Drawable, Resizable {
  constructor(
    private width: number,
    private height: number
  ) {}

  draw(): void {
    console.log('Drawing rectangle')
  }

  resize(width: number, height: number): void {
    this.width = width
    this.height = height
  }
}
```

---

## 模块与导入

### 1. 导入导出

```typescript
// ✅ 好 - 命名导出
export interface User {
  id: number
  name: string
}

export function createUser(name: string): User {
  return { id: Date.now(), name }
}

// ✅ 好 - 默认导出（适用于单一主要导出）
export default class UserService {
  // ...
}

// ✅ 好 - 导入
import { User, createUser } from './user'
import UserService from './UserService'
import type { Config } from './config' // 仅类型导入
```

### 2. 类型导入

```typescript
// ✅ 好 - 明确标记类型导入
import type { User } from './types'
import { type User, createUser } from './user'

// ❌ 避免 - 不必要的运行时导入
import { User } from './types' // 如果 User 只是类型
```

### 3. 路径别名

```typescript
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@utils/*": ["src/utils/*"]
    }
  }
}

// ✅ 使用别名
import { Button } from '@components/Button'
import { formatDate } from '@utils/date'
```

---

## 异步编程

### 1. Promise 类型

```typescript
// ✅ 好 - 明确的 Promise 返回类型
async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`)
  return response.json()
}

// ✅ 好 - 错误处理
async function fetchUserSafe(id: number): Promise<User | null> {
  try {
    const response = await fetch(`/api/users/${id}`)
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error('Failed to fetch user:', error)
    return null
  }
}
```

### 2. 类型守卫

```typescript
// ✅ 好 - 自定义类型守卫
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj
  )
}

// 使用
async function getUser(id: number): Promise<User | null> {
  const data = await fetchData(id)
  return isUser(data) ? data : null
}
```

---

## 错误处理

### 1. 自定义错误类

```typescript
// ✅ 好
class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message)
    this.name = 'AppError'
    Error.captureStackTrace(this, this.constructor)
  }
}

class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 'VALIDATION_ERROR', 400)
    this.name = 'ValidationError'
  }
}
```

### 2. 结果类型

```typescript
// ✅ 好 - Result 类型模式
type Success<T> = { ok: true; value: T }
type Failure<E> = { ok: false; error: E }
type Result<T, E = Error> = Success<T> | Failure<E>

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return { ok: false, error: 'Division by zero' }
  }
  return { ok: true, value: a / b }
}

// 使用
const result = divide(10, 2)
if (result.ok) {
  console.log(result.value)
} else {
  console.error(result.error)
}
```

---

## 最佳实践

### 1. 使用 `const` 断言

```typescript
// ✅ 好
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
} as const

// config.apiUrl = 'new-url' // 错误：无法修改
```

### 2. 类型缩窄

```typescript
// ✅ 好
function process(value: string | number) {
  if (typeof value === 'string') {
    // value 是 string 类型
    return value.toUpperCase()
  }
  // value 是 number 类型
  return value.toFixed(2)
}
```

### 3. 非空断言操作符 `!`（谨慎使用）

```typescript
// ❌ 避免过度使用
const element = document.getElementById('app')!

// ✅ 更好 - 显式检查
const element = document.getElementById('app')
if (!element) {
  throw new Error('Element not found')
}
```

### 4. 可选链和空值合并

```typescript
// ✅ 好
const userName = user?.profile?.name ?? 'Anonymous'
const count = data?.items?.length ?? 0

// ✅ 方法调用
user?.updateProfile?.()
```

### 5. 模板字面量类型

```typescript
// ✅ 好
type EventName = 'click' | 'focus' | 'blur'
type EventHandler = `on${Capitalize<EventName>}`
// 'onClick' | 'onFocus' | 'onBlur'

type HttpMethod = 'GET' | 'POST'
type Endpoint = `/api/${string}`
```

### 6. 声明合并（接口）

```typescript
// ✅ 好 - 扩展第三方库类型
interface Window {
  myCustomProperty: string
}

// 现在可以使用
window.myCustomProperty = 'value'
```

### 7. 泛型约束

```typescript
// ✅ 好
function getKeys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[]
}

// ✅ 多重约束
function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 }
}
```

### 8. 条件类型

```typescript
// ✅ 好
type IsArray<T> = T extends any[] ? true : false

type A = IsArray<string[]> // true
type B = IsArray<string>   // false

// ✅ 实用条件类型
type NonNullable<T> = T extends null | undefined ? never : T
type Flatten<T> = T extends Array<infer U> ? U : T
```

### 9. 映射类型

```typescript
// ✅ 好
type Readonly<T> = {
  readonly [P in keyof T]: T[P]
}

type Optional<T> = {
  [P in keyof T]?: T[P]
}

// ✅ 条件映射
type Nullable<T> = {
  [P in keyof T]: T[P] | null
}
```

### 10. 注释和文档

```typescript
// ✅ 好 - JSDoc 注释
/**
 * 计算两个数的和
 * @param a - 第一个数字
 * @param b - 第二个数字
 * @returns 两数之和
 * @throws {Error} 当参数不是有效数字时抛出错误
 * @example
 * ```ts
 * add(1, 2) // 3
 * ```
 */
function add(a: number, b: number): number {
  return a + b
}
```

---

## Vue 3 + TypeScript 特定规范

### 1. 组合式 API 类型

```typescript
// ✅ 好
import { ref, computed, type Ref } from 'vue'

interface User {
  id: number
  name: string
}

// 明确类型
const user = ref<User | null>(null)
const count = ref(0) // 自动推断为 Ref<number>

const doubleCount = computed(() => count.value * 2)
```

### 2. Props 和 Emits

```typescript
// ✅ 好 - defineProps with TypeScript
interface Props {
  title: string
  count?: number
  user: User
}

const props = defineProps<Props>()

// ✅ 带默认值
const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// ✅ Emits
interface Emits {
  (e: 'update', value: string): void
  (e: 'delete', id: number): void
}

const emit = defineEmits<Emits>()
```

### 3. 响应式类型

```typescript
// ✅ 好
import { reactive, type UnwrapRef } from 'vue'

interface State {
  user: User | null
  isLoading: boolean
}

const state = reactive<State>({
  user: null,
  isLoading: false
})
```

---

## 总结

遵循这些 TypeScript 编码规范将帮助您：
- ✅ 编写类型安全的代码
- ✅ 提高代码可读性和可维护性
- ✅ 减少运行时错误
- ✅ 利用 IDE 的智能提示和重构功能
- ✅ 与团队更好地协作

记住：**类型系统是你的朋友，不是敌人！** 💪

