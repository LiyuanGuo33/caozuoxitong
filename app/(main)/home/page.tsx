export default function HomePage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <p className="text-sm text-muted-foreground">早上好 👋</p>
        <h1 className="text-2xl font-bold tracking-tight">首页</h1>
      </header>

      {/* 每日进度占位 */}
      <section className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <p className="text-sm font-medium opacity-80">今日进度</p>
        <div className="mt-2 h-2 rounded-full bg-primary-foreground/20">
          <div className="h-2 w-2/5 rounded-full bg-primary-foreground" />
        </div>
        <p className="mt-1 text-xs opacity-70">已完成 2 / 5 个任务</p>
      </section>

      {/* 推荐技能占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">推荐学习</h2>
        <div className="flex flex-col gap-3">
          {['沟通表达', '时间管理', '批判性思维'].map((name) => (
            <div
              key={name}
              className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
            >
              <div className="size-10 rounded-lg bg-muted" />
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-xs text-muted-foreground">占位描述</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
