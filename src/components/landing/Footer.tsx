import logoCream from '../../assets/img/logo-cream.png'
import { handles, links } from '../../config'
import { BotIcon, InstagramIcon, TelegramIcon } from '../icons'

const col = 'flex min-w-0 flex-col gap-3'
const heading = 'text-[13px] font-bold tracking-[.16em] text-mustard uppercase'
const link = 'font-semibold text-cream no-underline hover:underline'
const contact = `${link} inline-flex items-center gap-2.5`
const hint = 'font-normal opacity-80'
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-cherry text-cream">
      <div className="container-page flex flex-col gap-9 pt-[clamp(40px,4.5vw,56px)] pb-7">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[2_1_280px] flex-col gap-[18px]">
            <img className="h-[72px] w-auto self-start" src={logoCream} alt="ПАВЛАВ" width={101} height={72} />
            <p className="max-w-[320px] text-[16px] leading-[1.6]">
              Pavlav Studio — студия вещей ручной работы. Делаем то, что хочется беречь и передавать дальше.
            </p>
          </div>

          <nav aria-label="Навигация" className={`${col} flex-[1_1_160px]`}>
            <span className={heading}>Сайт</span>
            <a className={link} href="#kozochki">
              Козочки
            </a>
            <a className={link} href="#predzakaz">
              Предзаказ
            </a>
            <a className={link} href={links.bot} target="_blank" rel="noopener">
              Написать нам
            </a>
          </nav>

          <div className={`${col} flex-[1_1_200px]`}>
            <span className={heading}>Контакты</span>
            <a className={contact} href={links.channel} target="_blank" rel="noopener">
              <TelegramIcon className="flex-none" />
              <span>
                @{handles.channel} <span className={hint}>· канал</span>
              </span>
            </a>
            <a className={contact} href={links.bot} target="_blank" rel="noopener">
              <BotIcon className="flex-none" />
              <span>
                @{handles.bot} <span className={hint}>· бот для заказа</span>
              </span>
            </a>
            <a className={contact} href={links.instagram} target="_blank" rel="noopener">
              <InstagramIcon className="flex-none" />
              <span>@{handles.instagram}</span>
            </a>
            <span>[ТЕЛЕФОН]</span>
            <span>[ГОРОД]</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-cream/35 pt-6 text-[14px] leading-[1.6]">
          <span>© {year} Pavlav Studio. Все права защищены.</span>
          <span>Самозанятое лицо, Республика Узбекистан: [ФИО] · ИНН (СТИР) [НОМЕР]</span>
        </div>
      </div>
    </footer>
  )
}
