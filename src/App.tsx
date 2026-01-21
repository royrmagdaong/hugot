
import './App.css'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

function App() {
const { width, height } = useWindowSize()

  return (
    <>
      <Confetti
        width={width}
        height={height}
        colors={[
          '#AEE1FF',
          '#CBDDF8'
        ]}
        gravity={0.03}
        wind={0.01}
        recycle={false}
        drawShape={ctx => {
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, 2 * Math.PI);
          ctx.fill();
        }}
      />
      <div style={{}}>
        <h1>It's Okay :)</h1>
        <p className="read-the-docs">
          We can’t force anyone to choose us.
        </p>
      </div>
    </>
  )
}

export default App
