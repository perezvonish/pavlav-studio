import { useState } from 'react'
import { Footer } from '../components/landing/Footer'
import { Goats } from '../components/landing/Goats'
import { Header } from '../components/landing/Header'
import { Hero } from '../components/landing/Hero'
import { MobileCta } from '../components/landing/MobileCta'
import { Preorder, type Order } from '../components/landing/Preorder'
import { YearBand } from '../components/landing/YearBand'
import { config, type GoatId } from '../config'
import { useDocumentMeta, useLocale } from '../i18n/hooks'
import '../i18n/landing'

const emptyOrder = Object.fromEntries(config.goats.map((g) => [g.id, 0])) as Order

/** Лендинг предзаказа козочек */
export function Landing() {
  const { t } = useLocale()
  useDocumentMeta(t('meta.title'), t('meta.description'))

  const [order, setOrder] = useState<Order>(emptyOrder)

  const setQty = (id: GoatId, qty: number) =>
    setOrder((o) => ({ ...o, [id]: Math.max(0, Math.min(config.maxPerGoat, qty)) }))

  // «Забронировать» на карточке: добавить козочку, если её ещё нет в заказе
  const want = (id: GoatId) => setOrder((o) => (o[id] === 0 ? { ...o, [id]: 1 } : o))

  return (
    <>
      <Header />
      <main>
        <Hero />
        <YearBand />
        <Goats onWant={want} />
        <Preorder order={order} onChange={setQty} />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
