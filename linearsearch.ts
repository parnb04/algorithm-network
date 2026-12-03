export function linearSearch(value : number[] , target : number ): number | undefined {

    for (let i = 1 ; i < value.length ; i++)
        if (value[i] === target){
            return i
        }
        
    return undefined
}
