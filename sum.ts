export function sum(a: number, b: number): number {
  return a + b;
}
export function shopping_cart(): string[]{
    return ["Milk", "T-shirts", "XBox", "PS5"];
}
export function login(callback: (arg0: string) => void) {
   callback('Login success')
    
}
export function fetchData(callback: (arg0: string) => void) {
   setTimeout(()=>callback('Data fetched'),1000)    
}

export const calculator={
    add:(a: any,b: any)=>a+b
}