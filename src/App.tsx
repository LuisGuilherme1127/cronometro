import { useState, useRef, useEffect } from 'react'

function Cronometro({ onStateChange }: { onStateChange: (isRunning: boolean, isReset: boolean) => void }) {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)
  const [isReset, setIsReset] = useState(true)

  useEffect(() => {
    onStateChange(isRunning, isReset)
  }, [isRunning, isReset, onStateChange])

  const start = () => {
    if (!isRunning) {
      setIsRunning(true)
      setIsReset(false)
      intervalRef.current = window.setInterval(() => {
        setTime((prev) => prev + 10)
      }, 10)
    }
  }

  const stop = () => {
    if (isRunning) {
      setIsRunning(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const reset = () => {
    if (!isRunning) {
      setTime(0)
      setIsReset(true)
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / 3600000)
    const minutes = Math.floor((milliseconds % 3600000) / 60000)
    const seconds = Math.floor((milliseconds % 60000) / 1000)
    const ms = Math.floor((milliseconds % 1000) / 10)
    const hoursStr = String(hours).padStart(2, '0')
    const minutesStr = String(minutes).padStart(2, '0')
    const secondsStr = String(seconds).padStart(2, '0')
    const msStr = String(ms).padStart(2, '0')
    return `${hoursStr}:${minutesStr}:${secondsStr}.${msStr}`
  }

  return (
    <>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Cronômetro</h1>
      <div style={{ 
        fontSize: 48, 
        fontFamily: 'monospace',
        fontWeight: 'bold',
        marginBottom: 30
      }}>
        {formatTime(time)}
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button 
          onClick={start} 
          disabled={isRunning}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: isRunning ? 'not-allowed' : 'pointer',
            opacity: isRunning ? 0.6 : 1
          }}
        >
          Iniciar
        </button>
        <button 
          onClick={stop} 
          disabled={!isRunning}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: !isRunning ? 'not-allowed' : 'pointer',
            opacity: !isRunning ? 0.6 : 1
          }}
        >
          Parar
        </button>
        <button 
          onClick={reset} 
          disabled={isRunning}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: isRunning ? 'not-allowed' : 'pointer',
            opacity: isRunning ? 0.6 : 1
          }}
        >
          Reiniciar
        </button>
      </div>
    </>
  )
}

function Temporizador({ onStateChange }: { onStateChange: (isRunning: boolean, isReset: boolean) => void }) {
  const [inputHours, setInputHours] = useState(0)
  const [inputMinutes, setInputMinutes] = useState(0)
  const [inputSeconds, setInputSeconds] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [isReset, setIsReset] = useState(true)

  useEffect(() => {
    onStateChange(isRunning, isReset)
  }, [isRunning, isReset, onStateChange])

  const totalMilliseconds = (h: number, m: number, s: number) =>
    h * 3600000 + m * 60000 + s * 1000

  const start = () => {
    if (!isRunning && timeLeft > 0) {
      setIsRunning(true)
      setHasStarted(true)
      setIsReset(false)
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 10) {
            clearInterval(intervalRef.current!)
            setIsRunning(false)
            return 0
          }
          return prev - 10
        })
      }, 10)
    }
  }

  const stop = () => {
    if (isRunning) {
      setIsRunning(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const reset = () => {
    if (!isRunning) {
      const ms = totalMilliseconds(inputHours, inputMinutes, inputSeconds)
      setTimeLeft(ms)
      setHasStarted(false)
      setIsReset(true)
    }
  }

  const setTimer = () => {
    const ms = totalMilliseconds(inputHours, inputMinutes, inputSeconds)
    setTimeLeft(ms)
    setHasStarted(false)
    setIsReset(true)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / 3600000)
    const minutes = Math.floor((milliseconds % 3600000) / 60000)
    const seconds = Math.floor((milliseconds % 60000) / 1000)
    const ms = Math.floor((milliseconds % 1000) / 10)
    const hoursStr = String(hours).padStart(2, '0')
    const minutesStr = String(minutes).padStart(2, '0')
    const secondsStr = String(seconds).padStart(2, '0')
    const msStr = String(ms).padStart(2, '0')
    return `${hoursStr}:${minutesStr}:${secondsStr}.${msStr}`
  }

  return (
    <>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Temporizador</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {/* HORAS */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={inputHours === 0 ? '' : inputHours}
            onChange={e => {
              let value = Number(e.target.value.replace(/\D/g, ''))
              if (isNaN(value)) value = 0
              if (value > 99) value = 99
              setInputHours(value)
            }}
            onFocus={e => e.target.value === '0' ? e.target.value = '' : null}
            onBlur={e => e.target.value === '' ? setInputHours(0) : null}
            disabled={isRunning || hasStarted}
            style={{ width: 50, fontSize: 18, textAlign: 'center', marginBottom: 2 }}
          />
          <span style={{ fontSize: 12, color: 'var(--primary-color)' }}>Horas</span>
          <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
            <button
              type="button"
              onClick={() => setInputHours(h => Math.min(h + 1, 99))}
              disabled={isRunning || hasStarted || inputHours >= 99}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Incrementar horas"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12l5-5 5 5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setInputHours(h => Math.max(h - 1, 0))}
              disabled={isRunning || hasStarted || inputHours <= 0}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Decrementar horas"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 8l5 5 5-5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <span>:</span>
        {/* MINUTOS */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={inputMinutes === 0 ? '' : inputMinutes}
            onChange={e => {
              let value = Number(e.target.value.replace(/\D/g, ''))
              if (isNaN(value)) value = 0
              if (value > 59) {
                const extraHours = Math.floor(value / 60)
                setInputHours(h => Math.min(h + extraHours, 99))
                value = value % 60
              }
              setInputMinutes(value)
            }}
            onFocus={e => e.target.value === '0' ? e.target.value = '' : null}
            onBlur={e => e.target.value === '' ? setInputMinutes(0) : null}
            disabled={isRunning || hasStarted}
            style={{ width: 50, fontSize: 18, textAlign: 'center', marginBottom: 2 }}
          />
          <span style={{ fontSize: 12, color: 'var(--primary-color)' }}>Minutos</span>
          <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
            <button
              type="button"
              onClick={() => setInputMinutes(m => {
                let value = m + 1
                if (value > 59) {
                  setInputHours(h => Math.min(h + 1, 99))
                  return 0
                }
                return value
              })}
              disabled={isRunning || hasStarted || (inputMinutes >= 59 && inputHours >= 99)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Incrementar minutos"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12l5-5 5 5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setInputMinutes(m => Math.max(m - 1, 0))}
              disabled={isRunning || hasStarted || inputMinutes <= 0}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Decrementar minutos"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 8l5 5 5-5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <span>:</span>
        {/* SEGUNDOS */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={inputSeconds === 0 ? '' : inputSeconds}
            onChange={e => {
              let value = Number(e.target.value.replace(/\D/g, ''))
              if (isNaN(value)) value = 0
              if (value > 59) {
                const extraMinutes = Math.floor(value / 60)
                setInputMinutes(m => {
                  let newMinutes = m + extraMinutes
                  let newHours = inputHours
                  if (newMinutes > 59) {
                    const extraHours = Math.floor(newMinutes / 60)
                    newHours = Math.min(newHours + extraHours, 99)
                    newMinutes = newMinutes % 60
                    setInputHours(newHours)
                  }
                  return newMinutes % 60
                })
                value = value % 60
              }
              setInputSeconds(value)
            }}
            onFocus={e => e.target.value === '0' ? e.target.value = '' : null}
            onBlur={e => e.target.value === '' ? setInputSeconds(0) : null}
            disabled={isRunning || hasStarted}
            style={{ width: 50, fontSize: 18, textAlign: 'center', marginBottom: 2 }}
          />
          <span style={{ fontSize: 12, color: 'var(--primary-color)' }}>Segundos</span>
          <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
            <button
              type="button"
              onClick={() => setInputSeconds(s => {
                let value = s + 1
                if (value > 59) {
                  setInputMinutes(m => {
                    let newMinutes = m + 1
                    let newHours = inputHours
                    if (newMinutes > 59) {
                      const extraHours = Math.floor(newMinutes / 60)
                      newHours = Math.min(newHours + extraHours, 99)
                      newMinutes = newMinutes % 60
                      setInputHours(newHours)
                    }
                    return newMinutes % 60
                  })
                  return 0
                }
                return value
              })}
              disabled={isRunning || hasStarted || (inputSeconds >= 59 && inputMinutes >= 59 && inputHours >= 99)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Incrementar segundos"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12l5-5 5 5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setInputSeconds(s => Math.max(s - 1, 0))}
              disabled={isRunning || hasStarted || inputSeconds <= 0}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
              aria-label="Decrementar segundos"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 8l5 5 5-5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <button
          onClick={setTimer}
          disabled={isRunning || hasStarted}
          style={{ padding: '6px 12px', fontSize: 14, marginLeft: 8 }}
        >
          Definir
        </button>
      </div>
      <div style={{ 
        fontSize: 48, 
        fontFamily: 'monospace',
        fontWeight: 'bold',
        marginBottom: 30
      }}>
        {formatTime(timeLeft)}
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button 
          onClick={start} 
          disabled={isRunning || timeLeft === 0}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: isRunning || timeLeft === 0 ? 'not-allowed' : 'pointer',
            opacity: isRunning || timeLeft === 0 ? 0.6 : 1
          }}
        >
          Iniciar
        </button>
        <button 
          onClick={stop} 
          disabled={!isRunning}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: !isRunning ? 'not-allowed' : 'pointer',
            opacity: !isRunning ? 0.6 : 1
          }}
        >
          Pausar
        </button>
        <button 
          onClick={reset} 
          disabled={isRunning || !hasStarted}
          style={{
            padding: '12px 24px',
            fontSize: 16,
            cursor: isRunning || !hasStarted ? 'not-allowed' : 'pointer',
            opacity: isRunning || !hasStarted ? 0.6 : 1
          }}
        >
          Reiniciar
        </button>
      </div>
    </>
  )
}

const THEME_KEY = 'cronotimer-theme'

type Theme = 'light' | 'dark'

function App() {
  const [modo, setModo] = useState<'cronometro' | 'temporizador'>('cronometro')
  const [bloquearTroca, setBloquearTroca] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
    // Detecta preferência do sistema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
    return 'dark'
  })

  // Aplica a classe de tema no #root
  useEffect(() => {
    const root = document.getElementById('root')
    if (root) {
      root.classList.remove('light', 'dark')
      root.classList.add(theme)
    }
    document.body.classList.remove('light', 'dark')
    document.body.classList.add(theme)
  }, [theme])

  // Salva tema no localStorage
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  // Recebe do filho se está rodando ou não e se está resetado
  const handleStateChange = (isRunning: boolean, isReset: boolean) => {
    setBloquearTroca(isRunning || !isReset)
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      height: '100%',
      gap: 24,
      minHeight: '100vh',
      width: '100vw',
      boxSizing: 'border-box',
      background: 'var(--background-color)',
      color: 'var(--text-color)',
      transition: 'background 0.2s, color 0.2s'
    }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => setModo('cronometro')}
          style={{
            padding: '10px 20px',
            fontSize: 16,
            fontWeight: modo === 'cronometro' ? 'bold' : 'normal',
            background: modo === 'cronometro' ? 'var(--primary-color)' : 'var(--button-bg)',
            color: modo === 'cronometro' ? '#fff' : 'var(--primary-color)',
            border: modo === 'cronometro' ? '2px solid var(--primary-hover)' : '2px solid var(--primary-color)',
            cursor: modo === 'cronometro' || bloquearTroca ? 'not-allowed' : 'pointer',
            opacity: modo === 'cronometro' ? 1 : bloquearTroca ? 0.5 : 0.9,
            boxShadow: modo === 'cronometro' ? '0 2px 8px 0 rgba(100,108,255,0.10)' : undefined
          }}
          disabled={modo === 'cronometro' || bloquearTroca}
        >
          Cronômetro
        </button>
        <button
          onClick={() => setModo('temporizador')}
          style={{
            padding: '10px 20px',
            fontSize: 16,
            fontWeight: modo === 'temporizador' ? 'bold' : 'normal',
            background: modo === 'temporizador' ? 'var(--primary-color)' : 'var(--button-bg)',
            color: modo === 'temporizador' ? '#fff' : 'var(--primary-color)',
            border: modo === 'temporizador' ? '2px solid var(--primary-hover)' : '2px solid var(--primary-color)',
            cursor: modo === 'temporizador' || bloquearTroca ? 'not-allowed' : 'pointer',
            opacity: modo === 'temporizador' ? 1 : bloquearTroca ? 0.5 : 0.9,
            boxShadow: modo === 'temporizador' ? '0 2px 8px 0 rgba(100,108,255,0.10)' : undefined
          }}
          disabled={modo === 'temporizador' || bloquearTroca}
        >
          Temporizador
        </button>
        <button
          onClick={toggleTheme}
          style={{
            marginLeft: 16,
            padding: '10px 20px',
            fontSize: 16,
            fontWeight: 600,
            background: 'var(--button-bg)',
            color: 'var(--primary-color)',
            border: '2px solid var(--primary-color)',
            cursor: 'pointer',
            opacity: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
          aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          {theme === 'dark' ? (
            <>
              <span style={{fontSize: 18}}>🌞</span> Modo Claro
            </>
          ) : (
            <>
              <span style={{fontSize: 18}}>🌙</span> Modo Escuro
            </>
          )}
        </button>
      </div>
      {modo === 'cronometro' ? <Cronometro onStateChange={handleStateChange} /> : <Temporizador onStateChange={handleStateChange} />}
    </div>
  )
}

export default App
