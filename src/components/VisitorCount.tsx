import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

export function VisitorCount() {
  const { t, lang } = useI18n()
  const [result, setResult] = useState<number | 'error' | null>(null)

  useEffect(() => {
    if (import.meta.env.DEV) return
    const controller = new AbortController()
    let disposed = false
    const timeout = window.setTimeout(() => controller.abort(), 6000)

    async function countVisit() {
      try {
        const response = await fetch('https://countapi.mileshilliard.com/api/v1/hit/returnsgd_pages_dev_homepage_views_6d7097e', { signal: controller.signal })
        if (!response.ok) throw new Error(`Counter returned HTTP ${response.status}`)
        const data: { value?: unknown } = await response.json()
        if ((typeof data.value !== 'number' && typeof data.value !== 'string') || String(data.value).trim() === '') {
          throw new Error('Counter returned no numeric value')
        }
        const value = Number(data.value)
        if (!Number.isSafeInteger(value) || value < 0) throw new Error('Counter returned an invalid count')
        if (!disposed) setResult(value)
      } catch {
        if (!disposed) setResult('error')
      } finally {
        window.clearTimeout(timeout)
      }
    }
    void countVisit()
    return () => {
      disposed = true
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [])

  if (result === 'error') return <p>{t.ui.visitorUnavailable}</p>
  return <p>{lang === 'zh' ? '累计访问：' : 'Page views: '}{result === null ? '—' : new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US').format(result)}</p>
}
