import { Algroritm } from './algoritm'
import { CellBar } from './entities/cellBar/cellBar'
import { CustomInput } from './entities/custom/input/custom-input'
import { Field } from './entities/field/Field'
import { Inputs } from './entities/inputs/inputs'
import './style.css'

const size = 10

const $app = $('#app')
customElements.define('custom-input', CustomInput)
const cellBar = new CellBar
globalThis.cellTypes = cellBar.cellTypes
const field = new Field(size, cellBar.cellTypes)



const inputs = new Inputs(function (event) {
    
    Algroritm(field, this.data['speed'])

})

