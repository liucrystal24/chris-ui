function add(a, b) {
  console.log(this)
  return a + b
}

let test = 1

const handler = {
  apply(target, thisArg, argumentsList) {
    console.log('拦截前', target, thisArg, argumentsList)
    console.log(thisArg.test)
    const result = Reflect.apply(target, thisArg, argumentsList)
    console.log('拦截后', result)
    return result
  },
}

const proxiedAdd = new Proxy(add, handler)

console.log(proxiedAdd(1, 2))
