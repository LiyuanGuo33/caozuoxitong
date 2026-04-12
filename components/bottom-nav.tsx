'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, CalendarCheck, Globe, BarChart2, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/home', label: '首页', icon: Home },
  { href: '/today', label: '今日', icon: CalendarCheck },
  { href: '/world', label: '世界', icon: Globe },
  { href: '/report', label: '报告', icon: BarChart2 },
  { href: '/profile', label: '我的', icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-xs font-medium transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'size-5 shrink-0 transition-transform',
                  isActive && 'scale-110'
                )}
              />
              <span className="truncate">{label}</span>
            </Link>
          )
        })}
      </div>
      {/* Safe area for devices with home indicator */}
      <div className="h-safe-bottom" />
    </nav>
  )
}
