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