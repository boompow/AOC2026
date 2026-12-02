export { }

import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'day-2', 'input.txt')

try {
    let waypoints = fs.readFileSync(filePath, 'utf-8')
    const hashTable = {
        "r": 0,
        "o": 1,
        "y": 2,
        "g": 3,
        "b": 4,
        "v": 5
    }

    let dist = 0
    let prev = "r" //robot starts at r


    for (let waypoint of waypoints) {
        const currVal = hashTable[waypoint]
        const prevVal = hashTable[prev]

        if (prevVal < currVal) {
            dist += Math.abs(currVal - prevVal)
        } else {
            if (dist === 0 && prev === "r" && waypoint === "r") {
                dist += 0
            }

            dist += 6 - Math.abs(currVal - prevVal) // 6 is the cycle of ROYGBV
        }

        prev = waypoint
    }

    console.log(dist)
} catch (error) {
    console.log(error)
}

