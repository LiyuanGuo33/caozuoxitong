import Link from 'next/link'

const MISSIONS = [
  { id: 'mission-1', title: '初阶沟通者', desc: '掌握基础沟通技能', progress: 60 },
  { id: 'mission-2', title: '高效时间管理', desc: '建立个人时间系统', progress: 20 },
  { id: 'mission-3', title: '批判性思考', desc: '培养逻辑分析能力', progress: 0 },
]

export default function WorldPage() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight">技能世界</h1>
        <p className="text-sm text-muted-foreground">选择你的成长路径</p>
      </header>

      {/* 任务地图占位 */}
      <div className="relative flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-border">
        <span className="text-sm text-muted-foreground">地图占位区域</span>
      </div>

      {/* 任务列表 */}
      <section>
        <h2 className="mb-3 text-base font-semibold">进行中的旅程</h2>
        <div className="flex flex-col gap-3">
          {MISSIONS.map((mission) => (
            <Link
              key={mission.id}
              href={`/world/${mission.id}`}
              className="flex flex-col gap-2 rounded-xl border border-border bg-background p-4 active:bg-muted/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{mission.title}</span>
                <span className="text-xs text-muted-foreground">{mission.progress}%</span>
              </div>
              <p className="text-xs text-muted-foreground">{mission.desc}</p>
              <div className="h-1.5 rounded-full bg-muted">
                <div
                  className="h-1.5 rounded-full bg-primary transition-all"
                  style={{ width: `${mission.progress}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
