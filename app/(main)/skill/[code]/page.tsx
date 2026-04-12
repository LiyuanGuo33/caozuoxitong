import Link from 'next/link'

export default async function SkillPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params

  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="flex items-center gap-2 pt-2">
        <Link
          href="/home"
          className="flex size-8 items-center justify-center rounded-full bg-muted text-sm"
        >
          ‹
        </Link>
        <h1 className="text-xl font-bold tracking-tight">技能详情</h1>
      </header>

      {/* 技能封面占位 */}
      <div className="relative flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border">
        <div className="flex flex-col items-center gap-2">
          <div className="size-14 rounded-2xl bg-primary/20" />
          <span className="text-sm font-semibold text-muted-foreground">
            技能代码：{code}
          </span>
        </div>
      </div>

      {/* 基本信息占位 */}
      <div className="rounded-2xl border border-border bg-background p-5">
        <h2 className="text-lg font-bold">技能名称占位</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          技能描述占位区域。这里将展示该技能的详细介绍与学习目标。
        </p>
        <div className="mt-4 flex gap-3">
          <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            初级
          </span>
          <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            约 2 周
          </span>
        </div>
      </div>

      {/* 学习模块占位 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">学习模块</h2>
        <div className="flex flex-col gap-3">
          {['模块一：基础概念', '模块二：实践练习', '模块三：综合测验'].map(
            (module, i) => (
              <div
                key={module}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {i + 1}
                </div>
                <span className="text-sm">{module}</span>
              </div>
            )
          )}
        </div>
      </section>

      {/* 开始学习按钮占位 */}
      <div className="sticky bottom-24 mt-2">
        <button className="w-full rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground">
          开始学习
        </button>
      </div>
    </div>
  )
}
