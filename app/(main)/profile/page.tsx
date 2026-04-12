import Link from 'next/link'

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight">我的</h1>
      </header>

      {/* 用户信息占位 */}
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5">
        <div className="size-16 rounded-full bg-muted" />
        <div className="flex flex-col gap-1">
          <span className="text-base font-semibold">用户名占位</span>
          <span className="text-sm text-muted-foreground">Lv.3 · 学习新星</span>
        </div>
      </div>

      {/* 成就概览占位 */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '技能', value: '12' },
          { label: '徽章', value: '5' },
          { label: '积分', value: '840' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-1 rounded-xl border border-border bg-background p-3"
          >
            <span className="text-xl font-bold">{item.value}</span>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 菜单列表 */}
      <section className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
        {[
          { label: '我的技能', href: '#' },
          { label: '学习记录', href: '#' },
          { label: '徽章收藏', href: '#' },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors border-b border-border last:border-none"
          >
            <span>{item.label}</span>
            <span className="text-muted-foreground">›</span>
          </Link>
        ))}
      </section>

      <section className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
        <Link
          href="/settings"
          className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors"
        >
          <span>设置</span>
          <span className="text-muted-foreground">›</span>
        </Link>
      </section>
    </div>
  )
}
