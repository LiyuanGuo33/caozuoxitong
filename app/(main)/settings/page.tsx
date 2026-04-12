export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight">设置</h1>
      </header>

      {/* 账号设置 */}
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          账号
        </h2>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
          {['个人信息', '绑定账号', '修改密码'].map((item) => (
            <button
              key={item}
              className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors border-b border-border last:border-none text-left"
            >
              <span>{item}</span>
              <span className="text-muted-foreground">›</span>
            </button>
          ))}
        </div>
      </section>

      {/* 学习偏好 */}
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          学习偏好
        </h2>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
          {['每日学习目标', '提醒通知', '语言设置'].map((item) => (
            <button
              key={item}
              className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors border-b border-border last:border-none text-left"
            >
              <span>{item}</span>
              <span className="text-muted-foreground">›</span>
            </button>
          ))}
        </div>
      </section>

      {/* 外观 */}
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          外观
        </h2>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
          {['主题颜色', '字体大小'].map((item) => (
            <button
              key={item}
              className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors border-b border-border last:border-none text-left"
            >
              <span>{item}</span>
              <span className="text-muted-foreground">›</span>
            </button>
          ))}
        </div>
      </section>

      {/* 其他 */}
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          其他
        </h2>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-background overflow-hidden">
          {['关于应用', '隐私政策', '清除缓存'].map((item) => (
            <button
              key={item}
              className="flex items-center justify-between px-4 py-3.5 text-sm hover:bg-muted/50 transition-colors border-b border-border last:border-none text-left"
            >
              <span>{item}</span>
              <span className="text-muted-foreground">›</span>
            </button>
          ))}
        </div>
      </section>

      <button className="rounded-2xl border border-destructive/40 bg-destructive/5 py-3.5 text-sm font-medium text-destructive">
        退出登录
      </button>
    </div>
  )
}
