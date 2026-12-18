import { useEffect } from 'react'
import posthog from 'posthog-js'
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom'
import Resume from './Resume'

function LegacyPortraitLink() {
  const { search, hash } = useLocation()
  return <Navigate replace to={{ pathname: '/', search, hash }} />
}

function PostHogPageView() {
  const location = useLocation()

  useEffect(() => {
    posthog.capture('$pageview')
  }, [location])

  return null
}

function ScrollToHash() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.replace('#', '')
    const scrollToTarget = () => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'auto' })
      }
    }
    scrollToTarget()
    const timeout = window.setTimeout(scrollToTarget, 200)
    return () => window.clearTimeout(timeout)
  }, [hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <PostHogPageView />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Resume />} />
        <Route path="/3d" element={<LegacyPortraitLink />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
