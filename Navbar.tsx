import Link from 'next/link'
import { useT } from '../lib/i18n'
import { useRouter } from 'next/router'

export default function Navbar(){
  const t = useT()
  const router = useRouter()
  const other = router.locale === 'pt' ? 'en' : 'pt'
  return (
    <nav className="w-full p-4 border-b border-gray-800">
      <div className="container mx-auto flex items-center justify-between">
        <Link href={`/${router.locale || 'pt'}`}><span className="text-2xl font-bold">{t('siteTitle')}</span></Link>
        <div className="flex gap-4 items-center">
          <Link href={`/${router.locale || 'pt'}/catalog`}>{t('catalog')}</Link>
          <Link href={`/${router.locale || 'pt'}/dashboard/vendor`}>{t('vendorDashboard')}</Link>
          <Link href={`/${router.locale || 'pt'}/auth/register`}>{t('register')}</Link>
          <Link href={`/${router.locale || 'pt'}`} className="ml-4 border px-2 rounded">{other.toUpperCase()}</Link>
        </div>
      </div>
    </nav>
  )
}
