import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AppRouter from '@/routes/AppRouter'
import IntroSequence from '@/intro/IntroSequence'

const App = () => {
  const [introComplete, setIntroComplete] = useState(
    () => sessionStorage.getItem('opmw-intro-seen') === '1'
  )

  const handleIntroComplete = () => {
    sessionStorage.setItem('opmw-intro-seen', '1')
    setIntroComplete(true)
  }

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {!introComplete ? (
          <IntroSequence key="intro" onComplete={handleIntroComplete} />
        ) : (
          <AppRouter key="app" />
        )}
      </AnimatePresence>
    </BrowserRouter>
  )
}

export default App
