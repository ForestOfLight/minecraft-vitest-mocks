/* eslint-disable max-classes-per-file */
import { vi } from 'vitest';

export const FormCancelationReason = {
    UserBusy: 'UserBusy',
    UserClosed: 'UserClosed',
};

export const uiManager = {
    closeAllForms: vi.fn(),
};

export class ModalFormData {
    elements = []
    titleText = undefined
    submitButtonText = undefined

    #add(type, details) {
        this.elements.push({ type, ...details })
        return this
    }

    title = vi.fn((titleText) => { this.titleText = titleText; return this })
    submitButton = vi.fn((submitButtonText) => { this.submitButtonText = submitButtonText; return this })
    divider = vi.fn(() => this.#add('divider', {}))
    dropdown = vi.fn((label, items, options) => this.#add('dropdown', { label, items, options }))
    header = vi.fn((text) => this.#add('header', { text }))
    label = vi.fn((text) => this.#add('label', { text }))
    slider = vi.fn((label, minimumValue, maximumValue, options) => this.#add('slider', { label, minimumValue, maximumValue, options }))
    textField = vi.fn((label, placeholderText, options) => this.#add('textField', { label, placeholderText, options }))
    toggle = vi.fn((label, options) => this.#add('toggle', { label, options }))
    show = vi.fn(async () => ({ canceled: true, cancelationReason: FormCancelationReason.UserClosed }))
}
export class ActionFormData {}

class Observable {
    #data
    #options

    constructor(initialData, options = {}) {
        this.#data = initialData
        this.#options = options
    }

    #subscribers = new Set()

    get options() { return this.#options }

    getData() { return this.#data }
    setData(data) {
        this.#data = data
        for (const callback of this.#subscribers)
            callback(data)
    }
    subscribe(callback) {
        this.#subscribers.add(callback)
        return callback
    }
    unsubscribe(callback) { return this.#subscribers.delete(callback) }
}

export class ObservableNumber extends Observable {}
export class ObservableString extends Observable {}
export class ObservableBoolean extends Observable {}
export class ObservableUIRawMessage extends Observable {}

export class CustomForm {
    static instances = []

    controls = []
    isShowing = false

    constructor(player, title) {
        this.player = player
        this.title = title
        CustomForm.instances.push(this)
    }

    #add(type, details) {
        this.controls.push({ type, ...details })
        return this
    }

    button = vi.fn((label, onClick, options) => this.#add('button', { label, onClick, options }))
    closeButton = vi.fn((options) => this.#add('closeButton', { options }))
    divider = vi.fn(() => this.#add('divider', {}))
    dropdown = vi.fn((label, observable, items, options) => this.#add('dropdown', { label, observable, items, options }))
    header = vi.fn((label, options) => this.#add('header', { label, options }))
    label = vi.fn((label, options) => this.#add('label', { label, options }))
    slider = vi.fn((label, observable, min, max, options) => this.#add('slider', { label, observable, min, max, options }))
    spacer = vi.fn(() => this.#add('spacer', {}))
    textField = vi.fn((label, observable, options) => this.#add('textField', { label, observable, options }))
    toggle = vi.fn((label, observable, options) => this.#add('toggle', { label, observable, options }))
    show = vi.fn(() => { this.isShowing = true })
    close = vi.fn(() => { this.isShowing = false })

    getControl(type) {
        return this.controls.find(control => control.type === type)
    }
}
