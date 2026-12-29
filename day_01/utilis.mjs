export const isEven = (num) => num % 2 ===0;
export const total = (...nums) => nums.reduce((sum,n)=>sum+n,0);
export default function formatStudent({name,marks}){
    return `${name}:${marks}`;
}