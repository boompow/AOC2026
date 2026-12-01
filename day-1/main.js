export { }

import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'day-1', 'input.txt')

try {
    let file = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)
    const hashTable = new Map()

    for (let i = 0; i < file.length; i++) {
        hashTable.set(file[i], ((hashTable.get(file[i]) ?? 0) + 1))
    }

    // the most frequent three
    const mostFrequent = Array.from(hashTable).sort((a, b) => b[1] - a[1]).slice(0, 3)
    let product = 1;

    for (let item of mostFrequent) {
        product *= Number(item[0])
    }

    console.log("most frequent", product)

    // least frequent three
    const leastFrequent = Array.from(hashTable).sort((a, b) => a[1] - b[1]).slice(0, 3)
    product = 1;

    for (let item of leastFrequent) {
        product *= Number(item[0])
    }

    console.log("least frequent", product)



} catch (error) {
    console.log(error)
}

