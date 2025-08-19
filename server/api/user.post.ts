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