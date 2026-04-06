export class CellBar { 
    CellType = class {
        actual = {}
        
        constructor($el) {
            this.$el = $el
            
            this.isSelected = false
            this.type = $el.attr('data-type')
            this.color = $el.attr('data-color') 
        }

        set isSelected(data) {
            this.actual.isSelected = data
            if (data) {
                this.$el.addClass('select')
                globalThis.selectedCellType = this.type
            } else {
                this.$el.removeClass('select')
            }
        }
        get isSelected() {
            // return this.$el.hasClass('select')
            return this.actual.isSelected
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
    
    constructor() {
        this.$bar = $('#inputs > .cell-bar')
        this.cellTypes = Array.from(this.$bar.find('.cell-in-bar')).map(el => new this.CellType($(el)))

        this.cellTypes.forEach(cellType => {
            cellType.$el.on('click', event => {
                this.cellTypes.forEach(cellType => {
                    cellType.isSelected = false
                })
                
                cellType.isSelected = true
            })
        })
    }
}