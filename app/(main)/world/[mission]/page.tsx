import Link from 'next/link'

export default async function MissionPage({
  params,
}: {
  params: Promise<{ mission: string }>
}) {
  const { mission } = await params

  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="flex items-center gap-2 pt-2">
        <Link
          href="/world"
          className="flex size-8 items-center justify-center rounded-full bg-muted text-sm"
        >
          ‹
        </Link>
        <h1 className="text-xl font-bold tracking-tight">旅程详情</h1>
      </header>

      {/* 旅程封面占位 */}
      <div className="relative flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border">
        <div className="flex flex-col items-center gap-2">
          <div className="size-14 rounded-2xl bg-primary/20" />
          <span className="text-sm font-semibold text-muted-foreground">
            旅程：{mission}
          </span>
        </div>
      </div>

      {/* 进度摘要 */}
      <div className="rounded-2xl border border-border bg-background p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">旅程进度</span>
          <span className="text-sm font-bold">3 / 8</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-muted">
          <div className="h-2 w-[37.5%] rounded-full bg-primary" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">完成全部关卡以解锁下一旅程</p>
      </div>

      {/* 关卡列表占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">关卡列表</h2>
        <div className="flex flex-col gap-3">
          {[
            { name: '关卡 1：入门', status: 'done' },
            { name: '关卡 2：基础', status: 'done' },
            { name: '关卡 3：进阶', status: 'done' },
            { name: '关卡 4：挑战', status: 'current' },
            { name: '关卡 5：实战', status: 'locked' },
            { name: '关卡 6：综合', status: 'locked' },
          ].map((level) => (
            <div
              key={level.name}
              className={`flex items-center gap-3 rounded-xl border p-4 transition-colors ${
                level.status === 'locked'
                  ? 'border-border bg-muted/30 opacity-50'
                  : level.status === 'current'
                    ? 'border-primary/40 bg-primary/5'
                    : 'border-border bg-background'
              }`}
            >
              <div
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  level.status === 'done'
                    ? 'bg-primary text-primary-foreground'
                    : level.status === 'current'
                      ? 'border-2 border-primary text-primary'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {level.status === 'done' ? '✓' : '○'}
              </div>
              <span className="text-sm font-medium">{level.name}</span>
              {level.status === 'locked' && (
                <span className="ml-auto text-xs text-muted-foreground">🔒</span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
