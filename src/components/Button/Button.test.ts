import { test, expect, describe, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from './Button.vue'

describe('Button.vue', () => {
  test('basic Button', () => {
    const wrapper = mount(Button, {
      props: {
        type: 'primary',
      },
      slots: {
        default: 'test Button',
      },
    })
    // classes
    expect(wrapper.classes()).toContain('chris-button--primary')
    // text
    expect(wrapper.get('button').text()).toBe('test Button')
    // event
    wrapper.get('button').trigger('click')
    expect(wrapper.emitted()).toHaveProperty('click')
  })
  test('disabled Button', () => {
    const wrapper = mount(Button, {
      props: {
        disabled: true,
      },
      slots: {
        default: 'disabled Button',
      },
    })
    // attribute
    expect(wrapper.get('button').attributes()).toHaveProperty('disabled')
    // event
    wrapper.get('button').trigger('click')
    expect(wrapper.emitted()).not.toHaveProperty('click')
  })
})
