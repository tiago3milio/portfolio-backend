-- CreateTable
CREATE TABLE "SkillSection" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "subtitle" TEXT NOT NULL DEFAULT 'Tecnologias e ferramentas que utilizo para criar soluções digitais modernas e escaláveis',
    "footerNote" TEXT NOT NULL DEFAULT '// Sempre a aprender e a explorar novas tecnologias',
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SkillSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SkillCategory" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SkillCategory_pkey" PRIMARY KEY ("id")
);

-- Seed initial section texts matching Skills.tsx
INSERT INTO "SkillSection" ("id", "subtitle", "footerNote", "updatedAt")
VALUES (
    'default',
    'Tecnologias e ferramentas que utilizo para criar soluções digitais modernas e escaláveis',
    '// Sempre a aprender e a explorar novas tecnologias',
    CURRENT_TIMESTAMP
)
ON CONFLICT ("id") DO NOTHING;

-- Seed initial skill categories matching Skills.tsx
INSERT INTO "SkillCategory" ("id", "title", "skills", "order", "createdAt", "updatedAt")
VALUES
    (
        '11111111-1111-4111-8111-111111111101',
        'Frontend Development',
        ARRAY['TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite']::TEXT[],
        0,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        '11111111-1111-4111-8111-111111111102',
        'Backend Development',
        ARRAY['Node.js', 'Express', 'REST APIs', 'PHP', 'Yii2', 'Microservices']::TEXT[],
        1,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        '11111111-1111-4111-8111-111111111103',
        'Database & Storage',
        ARRAY['MySQL', 'MariaDB', 'SQL Server', 'MongoDB', 'Supabase']::TEXT[],
        2,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        '11111111-1111-4111-8111-111111111104',
        'DevOps & Tools',
        ARRAY['Git', 'Docker', 'CI/CD', 'GitHub Actions', 'Linux', 'Bash']::TEXT[],
        3,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        '11111111-1111-4111-8111-111111111105',
        'Cloud & Infrastructure',
        ARRAY['Vercel', 'Netlify', 'Digital Ocean', 'CDN', 'DNS']::TEXT[],
        4,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        '11111111-1111-4111-8111-111111111106',
        'Design & UX',
        ARRAY['Figma', 'UI/UX Design', 'Responsive Design', 'Accessibility', 'Design Systems']::TEXT[],
        5,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    )
ON CONFLICT ("id") DO NOTHING;
