import { defineEventHandler } from 'h3'
import { db } from '../mock.util'

export default defineEventHandler(event => {
  return {
    code: 200,
    message: 'success',
    data: db.users
  }
})