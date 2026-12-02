export { }

import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'day-2', 'input.txt')

try {
    let waypoints = fs.readFileSync(filePath, 'utf-8')
    const freqencyHashTable = new Map()
    const hashTable = {
        "r": 0,
        "o": 1,
        "y": 2,
        "g": 3,
        "b": 4,
        "v": 5
    }

    for (let waypoint of waypoints) {
        freqencyHashTable.set(waypoint, ((freqencyHashTable.get(waypoint) ?? 0) + 1))
    }

    // lets first find the waypoints used and sort them so that each item is farthest from the other
    const waypointArr = Array.from(freqencyHashTable).map((a) => a[0]).sort((a, b) => hashTable[a] - hashTable[b])
    let left = 0
    let right = waypointArr.length - 1
    let lastVal = 0
    let sortedArray = []

    while (left <= right) {
        let leftVal = hashTable[waypointArr[left]]
        leftVal = leftVal < lastVal ? 6 - leftVal : leftVal === lastVal ? 6 : leftVal - lastVal

        let rightVal = hashTable[waypointArr[right]]
        rightVal = rightVal < lastVal ? 6 - rightVal : rightVal === lastVal ? 6 : rightVal - lastVal

        if (leftVal > rightVal) {
            sortedArray.push(waypointArr[left])
            left++
        } else {
            sortedArray.push(waypointArr[right])
            right--
        }
    }


    // calculating the longest distance
    let longestDist = 0
    let prev = "r"

    for (let waypoint of sortedArray) {
        const currVal = hashTable[waypoint]
        const prevVal = hashTable[prev]

        // add the product of the frequency of each waypoint minus 1 by 6, since 6 is the distance between each same waypoint
        // minus 1 is because the last way point is a boundary waypoint to the next waypoint and it's value is calculated in the conditional below
        longestDist += 6 * (freqencyHashTable.get(waypoint) - 1)

        // boundary point distance
        if (prevVal < currVal) {
            longestDist += Math.abs(currVal - prevVal)
        } else {
            longestDist += 6 - Math.abs(currVal - prevVal) // 6 is the cycle of ROYGBV
        }

        prev = waypoint
    }

    console.log(longestDist)
} catch (error) {
    console.log(error)
}

