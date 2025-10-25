import en from '../../locales/en/full.json'
import pt from '../../locales/pt/full.json'
import { useRouter } from 'next/router'
const map: any = { en, pt }
export function useT() {
  const { locale } = useRouter()
  const strings = map[locale || 'pt'] || map['pt']
  return (key: string) => strings[key] || key
}
