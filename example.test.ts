import { test, expect, describe, vi, Mocked } from 'vitest'
import { fncallback, request } from '@/utils/fn'

import axios from 'axios'
// 使用 vi.mock() 替换整个 axios 模块为 mock 版本
vi.mock('axios')
// 通过类型断言 as Mocked<typeof axios> 使 TypeScript 识别这是一个被 mock 的 axios 对象，以便获得类型提示
const axiosMock = axios as Mocked<typeof axios>

test('simple', () => {
  const name = 'chris'
  expect(name).toBe('chris')
  expect(1 + 1).not.toBe(3)
})

// describe 分组，test 测试用例
describe('function', () => {
  test('mockFn', () => {
    const number = 12
    const callback = vi.fn()
    fncallback(number, callback)
    expect(callback).toBeCalledWith(number)
  })
  test('spyOn', () => {
    const obj = {
      getName: () => 'chris',
    }
    const getNameSpy = vi.spyOn(obj, 'getName')
    obj.getName()
    expect(getNameSpy).toBeCalledTimes(1)
  })
  test('mock with third interface', async () => {
    // axiosMock 代替 axios.get，会有代码提示
    axiosMock.get.mockResolvedValue({ data: 123 })
    const result = await request('fake-url')
    expect(result).toBe(123)
  })
})
