import { prisma } from '../lib/prisma'
import { useT } from '../lib/i18n'

export default function Home({ featured }: { featured: any[] }) {
  const t = useT()
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold">{t('welcome')}</h1>
      <p className="mt-4">Joyfashion core ready. Configure .env and run migrations to start.</p>
    </div>
  )
}

export async function getServerSideProps() {
  const products = await prisma.product.findMany({ where: { published: true }, take: 6 })
  return { props: { featured: products } }
}
