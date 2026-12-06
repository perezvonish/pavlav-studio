import { createContext, useContext } from 'react'
import type { PageId } from '../routes'

/** Текущая страница — переключатель языка ведёт на неё же в другом языке */
export const PageContext = createContext<PageId>('home')

export const usePage = () => useContext(PageContext)
