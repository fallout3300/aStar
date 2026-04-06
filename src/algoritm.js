export function Algroritm(field, speed) {
    
    const selectedCells = []
    let selectedCell = null
    selectCell(field.grid.flat().find(cell => cell.type === 'start'))

    const intervalId = setInterval(() => {
        if (selectedCell?.type === 'finish') {
            console.log('finish')
            clearInterval(intervalId)
        } else {

            let { x, y } = selectedCell.getPos()

            

            const explore = lookOut((x, y) => {
                const cell = field.getCellByPos(x, y)
                if (cell && !cell.completedIndex && cell.type !== 'wall') {
                    return cell
                }
            })

            if (!explore) {
                selectCell(selectedCells.reduce(), 0)
            }

            function lookOut(checkFunction) {
                // if (!checkFunction(x, y - 1)) { // up
                //     if (!checkFunction(x + 1, y)) { // right
                //         if (!checkFunction(x, y + 1)) { // down
                //             if (!checkFunction(x - 1, y)) { // left
                //                 // dead end
                //                 return false
                //             }
                //         }
                //     }
                // }    
                const cell = checkFunction(x, y - 1) || checkFunction(x + 1, y) || checkFunction(x, y + 1) || checkFunction(x - 1, y) || false

                if (cell) {
                    console.log(cell)
                    selectCell(cell)
                }
                
                return cell
            }
        }
    }, speed * 1000);

    let i = 1

    function selectCell(cell, completedIndex) {
        if (selectedCell) {
            selectedCell.$el.removeClass('select')
            selectedCell.$el.addClass('completed')

            if (completedIndex) {
                selectedCell.completedIndex = completedIndex
            } else {
                selectedCell.completedIndex = i++
            }

            selectedCells.push(selectedCell)
        }

        selectedCell = cell

        selectedCell?.$el.addClass('select')
    }
}

