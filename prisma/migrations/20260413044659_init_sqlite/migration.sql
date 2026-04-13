-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "studentGoalSelections" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "goalType" TEXT NOT NULL,
    "selectedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "studentGoalSelections_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "skills" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "module" TEXT NOT NULL,
    "chapterCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "difficulty" INTEGER NOT NULL,
    "world" TEXT NOT NULL,
    "contentLevel" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "skillRelations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fromSkillCode" TEXT NOT NULL,
    "toSkillCode" TEXT NOT NULL,
    "relationType" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "skillRelations_fromSkillCode_fkey" FOREIGN KEY ("fromSkillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "skillRelations_toSkillCode_fkey" FOREIGN KEY ("toSkillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "missions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "skillCodesJson" JSONB NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "questionBank" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "stem" TEXT NOT NULL,
    "questionType" TEXT NOT NULL,
    "skillTagsJson" JSONB NOT NULL,
    "correctAnswer" TEXT NOT NULL,
    "optionsJson" JSONB,
    "difficulty" INTEGER NOT NULL,
    "errorType" TEXT,
    "explanationKey" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "skillCards" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "skillCode" TEXT NOT NULL,
    "cardType" TEXT NOT NULL,
    "templateCode" TEXT NOT NULL,
    "questionIdsJson" JSONB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "skillCards_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "learningSessions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "skillCode" TEXT NOT NULL,
    "missionId" TEXT,
    "skillCardId" TEXT,
    "cardType" TEXT NOT NULL,
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" DATETIME,
    "sessionScore" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "learningSessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "learningSessions_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "learningSessions_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "missions" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "learningSessions_skillCardId_fkey" FOREIGN KEY ("skillCardId") REFERENCES "skillCards" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "taskAttempts" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "skillCode" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "sessionId" TEXT,
    "stepType" TEXT NOT NULL,
    "userAnswer" TEXT NOT NULL,
    "firstTryCorrect" BOOLEAN NOT NULL,
    "finalCorrect" BOOLEAN NOT NULL,
    "usedHint" BOOLEAN NOT NULL DEFAULT false,
    "responseTimeMs" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "taskAttempts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "taskAttempts_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "taskAttempts_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "questionBank" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "taskAttempts_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "learningSessions" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "skillState" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "skillCode" TEXT NOT NULL,
    "mastery" REAL NOT NULL DEFAULT 0,
    "stabilityLevel" REAL NOT NULL DEFAULT 0,
    "nextReviewAt" DATETIME,
    "isUnlocked" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "skillState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "skillState_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "feedbackEvents" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "skillCode" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "payloadJson" JSONB,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "feedbackEvents_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "feedbackEvents_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "recommendations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "recommendedSkillCode" TEXT NOT NULL,
    "recommendedCardType" TEXT NOT NULL,
    "recommendedStyle" TEXT,
    "reason" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "recommendations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "recommendations_recommendedSkillCode_fkey" FOREIGN KEY ("recommendedSkillCode") REFERENCES "skills" ("code") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "skills_code_key" ON "skills"("code");

-- CreateIndex
CREATE UNIQUE INDEX "skillRelations_fromSkillCode_toSkillCode_relationType_key" ON "skillRelations"("fromSkillCode", "toSkillCode", "relationType");

-- CreateIndex
CREATE UNIQUE INDEX "questionBank_code_key" ON "questionBank"("code");

-- CreateIndex
CREATE UNIQUE INDEX "skillState_userId_skillCode_key" ON "skillState"("userId", "skillCode");
