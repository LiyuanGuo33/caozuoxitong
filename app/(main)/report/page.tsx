export default function ReportPage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight">学习报告</h1>
        <p className="text-sm text-muted-foreground">本周概览</p>
      </header>

      {/* 核心指标占位 */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '学习天数', value: '5' },
          { label: '完成任务', value: '18' },
          { label: '学习时长', value: '2.4h' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 rounded-xl border border-border bg-background p-3"
          >
            <span className="text-xl font-bold">{stat.value}</span>
            <span className="text-center text-xs text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* 图表占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">每日活跃度</h2>
        <div className="flex h-40 items-end justify-between gap-1.5 rounded-2xl border border-border bg-background px-4 pb-4 pt-6">
          {[40, 70, 30, 90, 60, 80, 50].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md bg-primary/70"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-muted-foreground">
                {['一', '二', '三', '四', '五', '六', '日'][i]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 技能雷达占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">技能分布</h2>
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-background">
          <span className="text-sm text-muted-foreground">雷达图占位区域</span>
        </div>
      </section>
    </div>
  )
}
