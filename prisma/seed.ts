import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

import skillsData from "../specs/skills.json";
import relationsData from "../specs/skill-relations.json";
import missionsData from "../specs/missions.json";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./coa-skill.db",
});

const prisma = new PrismaClient({ adapter });

// ── Types ──────────────────────────────────────────────────────────────────────

interface SkillSpec {
  code: string;
  module: string;
  chapterCode: string;
  title: string;
  description: string;
  difficulty: number;
  world: string;
  contentLevel: string;
}

interface RelationSpec {
  from: string;
  to: string;
  type: string;
}

interface MissionSpec {
  code: string;
  chapterCode: string;
  title: string;
  description: string;
  worldFocus: string[];
  status: string;
}

interface CsvRow {
  skillCode: string;
  cardType: string;
  stepType: string;
  questionCode: string;
  world: string;
  difficulty: string;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function parseCsv(filename: string): CsvRow[] {
  const filepath = path.join(process.cwd(), "specs", filename);
  const text = fs.readFileSync(filepath, "utf-8");
  const [header, ...rows] = text.trim().split("\n");
  const cols = header.split(",").map((c) => c.trim());
  return rows.map((row) => {
    const vals = row.split(",").map((v) => v.trim());
    return Object.fromEntries(cols.map((col, i) => [col, vals[i]])) as CsvRow;
  });
}

const TEMPLATE_CODE: Record<string, string> = {
  first_learn: "tpl_first_learn",
  review:      "tpl_review",
  quick_check: "tpl_quick_check",
};

// ── Main ───────────────────────────────────────────────────────────────────────

async function main() {
  console.log("⏳ Seeding...");

  const skills    = skillsData as SkillSpec[];
  const relations = relationsData as RelationSpec[];
  const missions  = missionsData as MissionSpec[];
  const qRows     = parseCsv("question-skeleton.csv");

  // ── 1. Skills ────────────────────────────────────────────────────────────────
  for (const s of skills) {
    await prisma.skill.upsert({
      where:  { code: s.code },
      create: { code: s.code, module: s.module, chapterCode: s.chapterCode,
                title: s.title, description: s.description, difficulty: s.difficulty,
                world: s.world, contentLevel: s.contentLevel },
      update: { module: s.module, chapterCode: s.chapterCode, title: s.title,
                description: s.description, difficulty: s.difficulty,
                world: s.world, contentLevel: s.contentLevel },
    });
  }
  console.log(`  ✓ skills (${skills.length})`);

  // ── 2. Skill Relations ───────────────────────────────────────────────────────
  for (const r of relations) {
    await prisma.skillRelation.upsert({
      where:  { fromSkillCode_toSkillCode_relationType:
                  { fromSkillCode: r.from, toSkillCode: r.to, relationType: r.type } },
      create: { fromSkillCode: r.from, toSkillCode: r.to, relationType: r.type },
      update: {},
    });
  }
  console.log(`  ✓ skillRelations (${relations.length})`);

  // ── 3. Missions ──────────────────────────────────────────────────────────────
  // Delete and recreate so order and worldFocus stay in sync with missions.json.
  // Safe in dev because learningSessions are not seeded.
  await prisma.mission.deleteMany();
  await prisma.mission.createMany({
    data: missions.map((m, i) => ({
      title:          m.title,
      description:    m.description,
      skillCodesJson: m.worldFocus,
      orderIndex:     i,
    })),
  });
  console.log(`  ✓ missions (${missions.length})`);

  // ── 4. Question Bank ─────────────────────────────────────────────────────────
  // Each row in the CSV becomes one skeleton question.
  // Stems and options are stubs — to be filled by content editing later.
  for (const row of qRows) {
    await prisma.questionBank.upsert({
      where:  { code: row.questionCode },
      create: {
        code:           row.questionCode,
        stem:           `[TODO] ${row.skillCode} · ${row.stepType} 题目待填写`,
        questionType:   "multiple_choice",
        skillTagsJson:  [row.skillCode],
        correctAnswer:  "A",
        optionsJson:    ["A. 待填", "B. 待填", "C. 待填", "D. 待填"],
        difficulty:     Number(row.difficulty),
        explanationKey: `${row.questionCode}.explanation`,
      },
      update: { difficulty: Number(row.difficulty) },
    });
  }
  console.log(`  ✓ questionBank (${qRows.length})`);

  // ── 5. Skill Cards ───────────────────────────────────────────────────────────
  // Delete first so question IDs don't go stale after a re-seed.
  await prisma.skillCard.deleteMany();

  // Build code → DB id map from freshly created questions
  const allQuestions = await prisma.questionBank.findMany({
    select: { id: true, code: true },
  });
  const qIdByCode = new Map(allQuestions.map((q) => [q.code, q.id]));

  // Group CSV rows by (skillCode, cardType); preserve CSV row order within each group
  type Group = { skillCode: string; cardType: string; qIds: string[] };
  const groups = new Map<string, Group>();

  for (const row of qRows) {
    const key = `${row.skillCode}::${row.cardType}`;
    if (!groups.has(key)) {
      groups.set(key, { skillCode: row.skillCode, cardType: row.cardType, qIds: [] });
    }
    const dbId = qIdByCode.get(row.questionCode);
    if (dbId) groups.get(key)!.qIds.push(dbId);
  }

  await prisma.skillCard.createMany({
    data: [...groups.values()].map((g) => ({
      skillCode:       g.skillCode,
      cardType:        g.cardType as "first_learn" | "review" | "quick_check",
      templateCode:    TEMPLATE_CODE[g.cardType],
      questionIdsJson: g.qIds,
    })),
  });
  console.log(`  ✓ skillCards (${groups.size})`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
