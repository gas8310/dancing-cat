import Layout from './components/Layout'
import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import useAnimation from './hooks/useAnimation'
import './styles/global.css'
import './styles/animations.css'

function App() {
  const { isPlaying, toggleAnimation } = useAnimation()

  return (
    <Layout>
      <h1>🎵 Dancing Cat 🐱</h1>
      <DancingCat isPlaying={isPlaying} />
      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggleAnimation}
      />
    </Layout>
  )
}

export default App
