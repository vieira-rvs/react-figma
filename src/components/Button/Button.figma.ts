// url=https://www.figma.com/design/7cU47f6Tp0VmQ1gHWk2o0X/Biblioteca-react?node-id=1-62
// source=src/components/Button/Button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('value')
const showIcon = instance.getBoolean('asChild')
const disabled = instance.getEnum('isDisabled', {
  'false': false,
  'true': true,
})
// `state` (default | hover) é só estado visual de interação: em código vira :hover no CSS.

export default {
  example: figma.code`<Button${showIcon ? ' showIcon' : ''}${disabled ? ' disabled' : ''}>${label}</Button>`,
  imports: ['import { Button } from "./components/Button"'],
  id: 'button',
  metadata: { nestable: true },
}
