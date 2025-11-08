// Style your elements here
import styled from 'styled-components'

export const BgContainer = styled.div`
  background-image: linear-gradient(to top, #3c2940, #0b0c1e, #161617);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const ResponsiveContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Image = styled.img`
  height: 100px;
  width: 100px;
`

export const Description = styled.p`
  font-family: 'Roboto';
  font-size: 22px;
  color: #e2e8f0;
  font-weight: 400;
  margin-bottom: 20px;
`

export const Button = styled.button`
  background-color: #06b6d4;
  color: #ffffff;
  font-family: 'Roboto';
  border-radius: 6px;
  height: 40px;
  width: 80px;
  border: none;
  outline: none;
  cursor: pointer;
  margin-top: 20px;
`
