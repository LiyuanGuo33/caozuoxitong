export default function TodayPage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <p className="text-sm text-muted-foreground">2026年4月12日</p>
        <h1 className="text-2xl font-bold tracking-tight">今日任务</h1>
      </header>

      {/* 连续打卡占位 */}
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold">
          7
        </div>
        <div>
          <p className="text-sm font-semibold">连续学习 7 天</p>
          <p className="text-xs text-muted-foreground">保持势头，继续加油！</p>
        </div>
      </div>

      {/* 任务列表占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">待完成</h2>
        <div className="flex flex-col gap-3">
          {[
            { title: '阅读：沟通技巧第3章', duration: '10 分钟' },
            { title: '练习：主动倾听', duration: '5 分钟' },
            { title: '测验：昨日复习', duration: '5 分钟' },
          ].map((task) => (
            <div
              key={task.title}
              className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
            >
              <div className="size-5 shrink-0 rounded border-2 border-muted-foreground" />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{task.title}</span>
                <span className="text-xs text-muted-foreground">{task.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 已完成占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold text-muted-foreground">已完成</h2>
        <div className="flex flex-col gap-3">
          {['晨间回顾', '词汇练习'].map((title) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4 opacity-60"
            >
              <div className="size-5 shrink-0 rounded bg-muted-foreground/30" />
              <span className="text-sm line-through text-muted-foreground">{title}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
