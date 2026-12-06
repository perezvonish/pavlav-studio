import { useState } from 'react'
import { Countdown } from '../components/landing/Countdown'
import { Goats } from '../components/landing/Goats'
import { Header } from '../components/landing/Header'
import { Hero } from '../components/landing/Hero'
import { MobileCta } from '../components/landing/MobileCta'
import { Preorder, type Order } from '../components/landing/Preorder'
import { SiteFooter } from '../components/SiteFooter'
import { config, goatIds, type GoatId } from '../config'

const emptyOrder = Object.fromEntries(goatIds.map((id) => [id, 0])) as Order

/** Лендинг коллекции FANFARE 26/27 с предзаказом козочек */
export function Landing() {
  const [order, setOrder] = useState<Order>(emptyOrder)

  const setQty = (id: GoatId, qty: number) =>
    setOrder((o) => ({ ...o, [id]: Math.max(0, Math.min(config.maxPerGoat, qty)) }))

  // «Забронировать» на карточке: поставить 1, если козочки ещё нет в заказе
  const want = (id: GoatId) => setOrder((o) => (o[id] === 0 ? { ...o, [id]: 1 } : o))

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Countdown />
        <Goats onWant={want} />
        <Preorder order={order} onChange={setQty} />
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  )
}
