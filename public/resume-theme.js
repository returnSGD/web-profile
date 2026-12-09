(() => {
  const root = document.documentElement
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
  const modes = ['system', 'light', 'dark']
  let preference = 'system'

  function readPreference() {
    try {
      const saved = localStorage.getItem('theme')
      return modes.includes(saved) ? saved : 'system'
    } catch (error) {
      console.warn('无法读取主题偏好，将跟随系统。', error)
      return 'system'
    }
  }

  function applyTheme() {
    const dark = preference === 'dark' || (preference === 'system' && systemTheme.matches)
    root.classList.toggle('dark', dark)
    const themeColor = document.querySelector('meta[name="theme-color"]')
    themeColor.content = dark ? '#101013' : '#efefe9'
  }

  preference = readPreference()
  applyTheme()
  root.classList.remove('no-js')
  systemTheme.addEventListener('change', applyTheme)

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.getElementById('resume-theme')
    control.value = preference
    control.addEventListener('change', () => {
      preference = control.value
      applyTheme()
      try {
        localStorage.setItem('theme', preference)
      } catch (error) {
        console.warn('主题已切换，但无法保存偏好。', error)
      }
    })
    window.addEventListener('storage', (event) => {
      if (event.key === 'theme' || event.key === null) {
        preference = readPreference()
        control.value = preference
        applyTheme()
      }
    })
  })
})()
