import logoRed from '../../assets/img/logo-red.png'
import { useLocale } from '../../i18n/hooks'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { Button } from '../ui'

export function Header() {
  const { t } = useLocale()
  return (
    <>
      <header className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
        <img className="h-14 w-auto max-sm:h-11" src={logoRed} alt={t('common.logoAlt')} width={78} height={56} />
        <div className="flex items-center gap-3 max-sm:gap-2">
          <LanguageSwitcher />
          <Button
            href="#predzakaz"
            // <360px не помещается рядом с переключателем языка — там есть липкая кнопка внизу
            className="min-h-12 px-[26px] text-[16px] leading-none max-sm:min-h-11 max-sm:px-5 max-sm:text-[15px] max-[359px]:hidden"
          >
            {t('header.cta')}
          </Button>
        </div>
      </header>
      {/* Фестон-кромка под шапкой */}
      <div className="scallop" aria-hidden="true" />
    </>
  )
}
