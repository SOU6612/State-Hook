// Write your code here
import {useState} from 'react'

import {
  BgContainer,
  ResponsiveContainer,
  Image,
  Description,
  Button,
} from './styledComponents'

const Unlock = () => {
  const [action, setAction] = useState(false)

  const onClickUnlock = () => {
    setAction(prevState => !prevState)
  }

  const imgUrl = action
    ? 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
    : 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
  const altText = action ? 'unlock' : 'lock'
  const para = action ? 'Your Device is Unlocked' : 'Your Device is Locked'
  const btnText = action ? 'Lock' : 'Unlock'

  return (
    <BgContainer>
      <ResponsiveContainer>
        <Image src={imgUrl} alt={altText} />
        <Description>{para}</Description>
        <Button onClick={onClickUnlock}>{btnText}</Button>
      </ResponsiveContainer>
    </BgContainer>
  )
}

export default Unlock
