import { defineComponent, h, ref } from 'vue'
export default defineComponent({
  name: 'VNode',
  props: { msg: { type: String, default: '123' } },
  setup(props) {
    const count = ref(0)
    // return () => h('div', { class: 'app2' }, `${props.msg}: ${count.value}`)
    return () => (
      <div class="app2">
        {props.msg} : {count.value + 1}
      </div>
    )
  },
})
