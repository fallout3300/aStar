export class Inputs {
    constructor(onSubmit) {
        this.$form = $('#inputs > form')
        this.$inputs = this.$form.find('custom-input[type!="submit"]')
        this.$submit = this.$form.find('custom-input[type="submit"]')

        this.loadInputs()
        this.$form.on('my-input-event', onSubmit.bind(this))
    }
    saveInputs(data) {
        localStorage.setItem('inputs-data', JSON.stringify(data))
    }
    loadInputs() {
        const data = JSON.parse(localStorage.getItem('inputs-data'))
        if (data) {
            for (const name in data) {
                if (Object.prototype.hasOwnProperty.call(data, name)) {
                    const value = data[name];
                    
                    const element = (Array.from(this.$inputs).find(el => el.attrs.name === name))
                    element.value = value

                }
            }
        }
    }
    get data() {
        const res = {}
        this.$inputs.each((i, el) => {
            if (el.attrs.name) {
                if (el.value) {
                    res[el.attrs.name] = el.value
                } else {
                    res[el.attrs.name] = ''
                }
            }
        })
        this.saveInputs(res)
        return res
    }
}