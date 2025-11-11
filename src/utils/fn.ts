import axios from 'axios'
export function fncallback(number: number, callback: Function) {
  if (number > 10) {
    callback(number)
  }
}
export async function request(url: string) {
  const { data } = await axios.get(url)
  return data
}
