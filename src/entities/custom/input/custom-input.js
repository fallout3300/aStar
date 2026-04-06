import templateHTML from './custom-input.html?raw'
import templateCSS from './custom-input.css?raw'

export class CustomInput extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
    }

    connectedCallback() {
        // this.shadowRoot.innerHTML = `<style>${templateCSS}</style>${templateHTML}`;
        const template = document.createElement('template')
        template.innerHTML = `<style>${templateCSS}</style>${templateHTML}`

        this.shadowRoot.appendChild(template.content.cloneNode(true))
        this.render()
    }

    render() {  
        const addAttr = (attrName, tagName, finalAttrName = attrName) => {
            
            const attrValue = this.getAttribute(attrName)
            const element = this.shadowRoot.querySelector(tagName)
            if (attrValue && element) {
                
                element.setAttribute(finalAttrName, attrValue)
            }
        }
        this.attrs = {
            label: this.getAttribute('label'),
            name: this.getAttribute('name'),
            placeholder: this.getAttribute('placeholder'),
            type: this.getAttribute('type'),
            min: this.getAttribute('min'),
            max: this.getAttribute('max'),
        }
        this.elements = {
            host: this.shadowRoot,
            label: this.shadowRoot.querySelector('label'),
            span: this.shadowRoot.querySelector('span'),
            input: this.shadowRoot.querySelector('input'),
        }

        addAttr('name', 'input')
        addAttr('placeholder', 'input')
        addAttr('type', 'input')
        addAttr('min', 'input')
        addAttr('max', 'input')
        addAttr('value', 'input')
        addAttr('input-style', 'input', 'style')

        if (this.attrs.label) {
            this.elements.label.querySelector('span').append(this.attrs.label)
        }
        if (this.attrs.style) {
            host.setAttribute('style', this.attrs.style)
        }

        // this.triggerChange()
        this.eventListeners()
    }

    triggerSubmit() {
        const myEvent = new CustomEvent('my-input-event', {
            detail: { 
                value: this.elements.input.value,
                isValid: true 
            }, // Любые данные, которые хотите передать
            bubbles: true,    // Событие будет всплывать вверх по дереву DOM
            composed: true    // ПОЗВОЛЯЕТ событию выходить за пределы Shadow DOM
        });
    
        this.dispatchEvent(myEvent);
    }

    eventListeners() {
        if (this.attrs.label) {
            const handleFocus = (event) => {
                this.elements.span.setAttribute('active', 'true')
            }
            const handleBlur = (event) => {
                if (!event.target.value) {
                    this.elements.span.setAttribute('active', 'false')            
                }
            }
            
            this.elements.input.addEventListener('input', handleFocus)
            this.elements.input.addEventListener('focus', handleFocus)
            
            this.elements.input.addEventListener('blur', handleBlur)
        }
        if (this.attrs.type) {

            switch (this.attrs.type) {
                // case 'number':
                //     this.elements.input.addEventListener('input', event => this.value = +event.target.value)
                //     break;
                case 'submit':
                    // this.elements.input.addEventListener('click', event => this.value = +event.target.value)

                    this.elements.input.addEventListener('click', (event) => {
                        this.triggerSubmit();
                    });
                    
                    break;
            
                default:
                    this.elements.input.addEventListener('keydown', event => {
                        if (event.key === 'Enter') {
                            this.triggerSubmit()
                        }
                    })
                    break;
            }
        }
    }
    set value(val) {
        if (val) {
            this.elements.input.value = val
            this.elements.span.setAttribute('active', 'true')
        }
    }
    get value() {
        const val = this.elements.input.value
        return val
    }
}

// <style>
// :host {
//     display: block;
//     position: relative;
// }
// label {
//     display: flex;
//     flex-direction: column;
//     /* justify-content: center; */
//     /* align-items: center; */
// }
// span {
//     position: absolute;
//     top: .2em;
// }
// input {
//     color-scheme: dark;
//     border-radius: 1em;
//     padding: 1.5em .5em .5em .5em;
//     font-size: 1em;
//     outline: none;
//     border: none;
// }
// </style>
// <div style="${style}">
// <slot></slot> <!-- Сюда попадет вложенный HTML -->
// <label>
//     ${label && '<span>'+label+'</span>'}
//     <input placeholder="${placeholder}" name="${name}">
// </label>
// </div>