import logoRed from '../../assets/img/logo-red.png'
import { Button } from '../ui'

export function Header() {
  return (
    <>
      <header className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
        <img className="h-14 w-auto max-sm:h-11" src={logoRed} alt="ПАВЛАВ" width={78} height={56} />
        <Button
          href="#predzakaz"
          className="min-h-12 px-[26px] text-[16px] leading-none max-sm:min-h-11 max-sm:px-5 max-sm:text-[15px]"
        >
          Предзаказ
        </Button>
      </header>
      {/* Фестон-кромка под шапкой */}
      <div className="scallop" aria-hidden="true" />
    </>
  )
}
