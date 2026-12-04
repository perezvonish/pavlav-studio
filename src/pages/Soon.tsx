import logoRed from '../assets/img/logo-red.png'
import waves from '../assets/img/textures/waves.jpg'
import { InstagramIcon, TelegramIcon } from '../components/icons'
import { Button } from '../components/ui'
import { links } from '../config'

const social =
  'flex size-[52px] items-center justify-center rounded-full border-2 border-cherry text-cherry hover:bg-cherry hover:text-cream'

/** Заглушка «скоро открытие» — показывается вместо сайта до запуска */
export function Soon() {
  return (
    <div
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-cream bg-cover bg-center bg-no-repeat p-[clamp(16px,4vw,48px)]"
      style={{ backgroundImage: `url(${waves})` }}
    >
      <main className="relative flex w-full max-w-[620px] flex-col items-center gap-[22px] rounded-[28px] bg-cream px-[clamp(20px,5vw,56px)] py-[clamp(32px,6vw,64px)] text-center shadow-[0_20px_60px_rgba(61,43,34,.25)]">
        <img className="h-auto w-[clamp(140px,30vw,200px)]" src={logoRed} alt="ПАВЛАВ" width={200} height={143} />
        <span className="text-[13px] font-bold tracking-[.18em] text-cherry uppercase">скоро открытие</span>
        <h1 className="text-[clamp(30px,5vw,46px)] leading-[1.08] font-extrabold text-cherry">Занавес скоро поднимется</h1>
        <p className="max-w-[460px] text-[clamp(16px,2vw,18px)] leading-[1.6] text-balance">
          Сайт откроется совсем скоро.
          <br />
          А&nbsp;пока мы на&nbsp;связи в&nbsp;Telegram и&nbsp;Instagram.
        </p>
        <div className="mt-1.5 flex w-full flex-col items-center gap-3.5">
          <Button
            href={`${links.bot}?start=preorder`}
            target="_blank"
            rel="noopener"
            className="min-h-[58px] w-full max-w-[340px]"
          >
            <TelegramIcon size={22} />
            Предзаказ в Telegram
          </Button>
          <div className="flex justify-center gap-3">
            <a className={social} href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <InstagramIcon size={22} />
            </a>
            <a className={social} href={links.bot} target="_blank" rel="noopener" aria-label="Telegram">
              <TelegramIcon size={22} />
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
