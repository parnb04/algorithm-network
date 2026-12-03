export function binarySearch(value : number[] , target : number ): number | undefined {
    let left = 0
    let right = value.length - 1

    while (left <= right){
        const mid = Math.floor((left + right) / 2)

        if (value[mid] === target){
            return mid 
        }

        if (value[mid] < target){
            left = mid + 1 
        }else{
            right = mid - 1
        }

    }

    return undefined
}