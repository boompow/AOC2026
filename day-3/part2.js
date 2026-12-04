export { }


import fs from 'node:fs'
import path from 'node:path'

const filePath = path.join(process.cwd(), 'day-3', 'input.txt')

try {
    let forestRows = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)

    // solve as a vector where you take two random tree points and determine if the 3rd and 4th trees exist
    // to do that we'll need an array of the tree's x and y coordinates

    const forestHeight = forestRows.length
    const forestWidth = forestRows[0].length
    let forest = []

    for (let y = 0; y < forestHeight; y++) {
        for (let x = 0; x < forestWidth; x++) {
            if (forestRows[y][x] === "#") {
                forest.push([x, y])
            }
        }
    }

    let treeCount = 0

    function isValid(tree) {
        if ((tree[0] >= 0 && tree[0] < forestWidth) &&
            (tree[1] >= 0 && tree[1] < forestHeight) &&
            forestRows[tree[1]][tree[0]] === "#"
        ) {
            return true
        }

        return false
    }

    for (let firstTree of forest) {
        // we now have the x and y coordinate of the first tree
        for (let secondTree of forest) {
            // we now have the x and y coordinate of the second tree
            if (firstTree !== secondTree) {

                // x3 = x2 + (y2-y1)
                // y3 = y2 + (x1-x2)

                // x4 = x1 + (y2-y1)
                // y4 = y1 + (x1-x2)

                const diffY = secondTree[1] - firstTree[1]
                const diffX = firstTree[0] - secondTree[0]

                const thirdTree = [
                    secondTree[0] + diffY,
                    secondTree[1] + diffX
                ]
                const fourthTree = [
                    firstTree[0] + diffY,
                    firstTree[1] + diffX
                ]

                // now lets check if the 3rd and 4th trees are valid
                if (isValid(thirdTree) && isValid(fourthTree)) treeCount++
            }
        }
    }

    // since we are going to check for each square by using each side at a time, we are going to find the same square 4 times, so the final count should be 1/4 of the tree count

    console.log(treeCount / 4)
} catch (error) {
    console.log(error)
}