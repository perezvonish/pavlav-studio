import logo from '../../assets/img/logo-red.png'
import { useLocale } from '../../i18n/hooks'
import { LanguageMenu } from '../LanguageMenu'
import { Button, Scallop } from '../ui'

export function Header() {
  const { t } = useLocale()
  const short = t('header.ctaShort')
  return (
    <>
      {/* relative: на телефоне выпадашка языка позиционируется от шапки */}
      <header className="container-page relative z-5 flex flex-wrap items-center justify-between gap-4 py-5">
        <img className="h-14 w-auto max-sm:h-11" src={logo} alt={t('common.logoAlt')} width={78} height={56} />
        <div className="flex items-center gap-3 max-sm:gap-2">
          <LanguageMenu />
          <Button
            href="#predzakaz"
            // <360px не помещается рядом с выпадашкой языка — там есть липкая кнопка внизу
            className="min-h-12 px-[26px] text-[16px] leading-none whitespace-nowrap max-sm:min-h-11 max-sm:px-5 max-sm:text-[15px] max-[359px]:hidden"
          >
            {short ? (
              <>
                <span className="max-sm:hidden">{t('header.cta')}</span>
                <span className="sm:hidden">{short}</span>
              </>
            ) : (
              t('header.cta')
            )}
          </Button>
        </div>
      </header>
      <Scallop />
    </>
  )
}
