# mock data
https://nuxt.com/docs/4.x/guide/directory-structure/server

你可以利用 server/ 目录来创建本地 Mock API，用于开发时模拟后端接口。这是非常常见且推荐的做法。



`从 Nuxt 3.7 开始，如果你使用了 srcDir 配置，server/ 目录默认放在"/<srcDir>/server"， 但是也可以通过nuxt.config.ts配置serverDir的路径， 参考https://nuxt.com/docs/4.x/api/nuxt-config#serverdir`

##  一、Nuxt 的 server/ 目录说明
Nuxt 会自动加载 server/ 目录下的以下文件：

server/api/*.ts → 定义 API 路由（如 /api/users）
server/routes/*.ts → 自定义路由（可选）
server/middleware/*.ts → 中间件
server/plugins/*.ts → 服务端插件
所有 server/api/*.ts 文件会自动注册为 API 接口，无需手动配置路由。

## 二、创建 Mock API 示例
📁 目录结构
```bash
server/
└── api/
    ├── users.get.ts        → GET /api/users
    ├── user.post.ts        → POST /api/user
    └── mock.util.ts        → 公共工具：Mock 数据
```
1. 工具文件：server/mock.util.ts
```ts
// server/mock.util.ts

// 模拟数据库
const db = {
  users: [
    { id: '1', name: 'Alice', age: 24 },
    { id: '2', name: 'Bob', age: 28 }
  ]
}

export { db }
```
2. GET 接口：server/api/users.get.ts
```ts
// server/api/users.get.ts
import { defineEventHandler } from 'h3'
import { db } from '../mock.util'

export default defineEventHandler(event => {
  return {
    code: 200,
    message: 'success',
    data: db.users
  }
})
```
`访问：http://localhost:3000/api/users → 返回用户列表`
3. POST 接口：server/api/user.post.ts

```ts
// server/api/user.post.ts
import { defineEventHandler, readBody } from 'h3'
import { v4 as uuid } from 'uuid'
import { db } from '../mock.util'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const newUser = {
    id: uuid(),
    name: body.name,
    age: body.age
  }
  db.users.push(newUser)

  return {
    code: 201,
    message: '用户创建成功',
    data: newUser
  }
})
```
`请求：POST /api/user + JSON 体 → 添加新用户`
4. 动态路由：server/api/user/[id].get.ts
```ts
// server/api/user/[id].get.ts
import { defineEventHandler, getRouterParam } from 'h3'
import { db } from '../../mock.util'

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id')
  const user = db.users.find(u => u.id === id)

  if (!user) {
    return { code: 404, message: '用户不存在' }
  }

  return { code: 200, data: user }
})
```
`访问：/api/user/1 → 返回指定用户`
