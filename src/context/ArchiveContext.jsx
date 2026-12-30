import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { scenes, sceneMap } from '../data/scenes'

const ArchiveContext = createContext(null)

export function ArchiveProvider({ children }) {
  const [booted, setBooted] = useState(false)
  const [scene, setSceneState] = useState('hall')
  const [soundOn, setSoundOn] = useState(false)
  const [hoveredObject, setHoveredObject] = useState(null)
  const [activeProject, setActiveProject] = useState(null)
  const [pcFocused, setPcFocused] = useState(false)
  const [lowPower, setLowPower] = useState(false)
  const [transitionTick, setTransitionTick] = useState(0)
  const scrollCooldown = useRef(0)

  const goTo = useCallback((id) => {
    if (!sceneMap[id]) return
    setSceneState((prev) => {
      if (prev !== id) {
        setTransitionTick((t) => t + 1)
      }
      return id
    })
    if (id !== 'projects') setActiveProject(null)
    if (id !== 'about') setPcFocused(false)
  }, [])

  const stepScene = useCallback((dir) => {
    const now = performance.now()
    if (now - scrollCooldown.current < 850) return
    scrollCooldown.current = now
    setSceneState((prev) => {
      const i = scenes.findIndex((s) => s.id === prev)
      const nextIdx = Math.max(0, Math.min(scenes.length - 1, i + dir))
      if (nextIdx === i) return prev
      setTransitionTick((t) => t + 1)
      setActiveProject(null)
      setPcFocused(false)
      return scenes[nextIdx].id
    })
  }, [])

  const value = useMemo(
    () => ({
      booted,
      setBooted,
      scene,
      goTo,
      stepScene,
      soundOn,
      setSoundOn,
      hoveredObject,
      setHoveredObject,
      activeProject,
      setActiveProject,
      pcFocused,
      setPcFocused,
      lowPower,
      setLowPower,
      transitionTick,
      current: sceneMap[scene] || scenes[0],
    }),
    [
      booted,
      scene,
      goTo,
      stepScene,
      soundOn,
      hoveredObject,
      activeProject,
      pcFocused,
      lowPower,
      transitionTick,
    ],
  )

  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>
}

export function useArchive() {
  const ctx = useContext(ArchiveContext)
  if (!ctx) throw new Error('useArchive must be used within ArchiveProvider')
  return ctx
}
