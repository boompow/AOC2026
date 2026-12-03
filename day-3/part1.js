export { }


import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'day-3', 'input.txt')

try {
    let forestRows = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)
    let forestHashTable = new Map()

    for (let row = 0; row < forestRows.length; row++) {
        let set = new Set()
        for (let plot = 0; plot < forestRows[row].length; plot++) {
            if (forestRows[row][plot] === "#") {
                forestHashTable.set(row, set.add(plot))
            }
        }
    }



    // steps to finding the squares
    // 1. find the active tree # in the active row
    // 2. find the next tree (2nd tree) in the active row and calculate the distance b/n the trees, lets call that distX
    // 3. check if a tree (3rd tree) exists at the same column as the as the active tree and the row (active row + distX)
    // 4. If a tree (4th tree) exists at that point, look for the fourth tree that is distX from the the 3rd tree in the same row
    // 5. If the 4th tree exists, add to the treeCount variable and then reset 2nd, 3rd and 4th tree varables to null and move forward in the 1st tree row to find the next 2nd tree. 
    // 6. If there is no other 2nd tree on the row, then the 1st tree is changed to ground and the next first tree becomes the next tree on that active row
    // 7. If there are no more trees in the active row, then the next row becomes the active tree

    // edge cases
    // 8. If 2nd tree doesn't exist on the active row, then the active row becomes the next row
    // 9. If the 3rd tree doesn't exist, then the 2nd tree is dropped and we look for the next tree in the active row and if we find one, we look for the 3rd tree again
    // 10. If the 4th tree doesn't exist, then we drop both the 2nd and 3rd trees and find the next 2nd and 3rd trees and then look for the 4th tree


    let treeCount = 0

    for (let [row, plots] of forestHashTable.entries()) {
        let activeRowTrees = Array.from(plots)
        for (let tree = 0; tree < activeRowTrees.length - 1; tree++) {
            // activeRowTrees.length - 1 instead of activeRowTrees.length since there can not be a square with 1 tree per row

            const firstTree = activeRowTrees[tree]
            for (let nextTree = tree + 1; nextTree < activeRowTrees.length; nextTree++) {
                const secondTree = activeRowTrees[nextTree]
                const dist = secondTree - firstTree

                //  check if 3rd tree and 4th tree exist
                const thirdTree = forestHashTable.has(row + dist) ? forestHashTable.get(row + dist).has(firstTree) : false
                const fourthTree = forestHashTable.has(row + dist) ? forestHashTable.get(row + dist).has(secondTree) : false

                if (thirdTree && fourthTree) treeCount++
            }
        }
    }

    console.log(treeCount)
} catch (error) {
    console.log(error)
}