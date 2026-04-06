export class Field {
    Cell = class {
        static all = []
        actual = {}
        
        constructor($el, cellType) {
            this.$el = $el
            
            this.setType(cellType)

            this.constructor.all.push(this)
        }

        setType(cellType) {
            let resultCellType = cellType
            switch (cellType?.type ?? null) {
                case null:
                    resultCellType = globalThis.cellTypes[0]
                    break;
                case 'start':
                    this.constructor.all.forEach(cell => {
                        if (cell.type === 'start') {
                            cell.setType(null)
                        }
                    })
                    break;
                case 'finish':
                    this.constructor.all.forEach(cell => {
                        if (cell.type === 'finish') {
                            cell.setType(null)
                        }
                    })
                    break;
            
                default:
                    break;
            }
            
            this.type = resultCellType.type
            this.color = resultCellType.color
        }

        getPos() {
            const { x, y } = this.$el.data()
            return { x, y }
        }

        set color(data) {
            this.$el.css('background-color', data)
            this.actual.color = data
        }
        get color() {
            // return this.$el.css('background-color')
            return this.actual.color
        }
    }
    
    constructor(size, cellTypes) {
        this.cellTypes = cellTypes
        this.$field = $('#field')
        this.grid = Array.from({length: size}, v => Array.from({length: size}, v => null))

        console.log(this.$field)

        try {
            this.loadCells()            
        } catch (error) {
            this.fillField()            
        }
        
        this.$field.on('click', event => {
            const $target = $(event.target)
            const selectedCellType = this.getCellTypeByName(globalThis.selectedCellType)

            if (selectedCellType && $target.hasClass('cell')) {
                this.setCell($target, selectedCellType)
            }
        })
    }

    getCellTypeByName(name) {
        return this.cellTypes.find(cellType => {
            return cellType.type === name
        })
    }

    fillField(allCellTypes) {

        this.grid.forEach((row, i) => {
            row.forEach((cell, j) => {
                const $el = $(`<div class="cell" data-x="${j}" data-y="${i}"></div>`)
                
                this.grid[i][j] = new this.Cell($el, this.getCellTypeByName(allCellTypes[i][j]) ?? this.cellTypes[0])
                this.$field.append($el)
            })
        })
    }

    getCellByPos(x, y) {
        try {
            return this.grid[y][x]
        } catch(error) {
            return undefined
        }
    }
    getCellByTarget($target) {
        const { x, y } = $target.data()
        return this.getCellByPos(x, y)
    }

    setCell($target, cellType) {
        const cell = this.getCellByTarget($target)

        cell.setType(cellType)
        
        this.saveCells()
    }

    loadCells() {
        const allCellTypes = JSON.parse(localStorage.getItem('allCellTypes'))
            
        if (!allCellTypes) {
            throw new Error('not found')
        }

        console.log(allCellTypes)

        this.fillField(allCellTypes)
    }

    saveCells() {
        const getAllCellTypes = () => {
            const cellTypes = []

            this.grid.forEach((row, i) => {
                cellTypes.push([])
                row.forEach((cell, j) => {
                    cellTypes[i].push(cell.type)
                })
            })
    
            return cellTypes
        }

        localStorage.setItem('allCellTypes', JSON.stringify(getAllCellTypes()))
    }
}