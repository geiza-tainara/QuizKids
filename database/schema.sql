
-- ==========================================
-- QUIZKIDS - ESTRUTURA DO BANCO DE DADOS
-- ==========================================

CREATE TABLE IF NOT EXISTS public.activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    pillar VARCHAR(50) NOT NULL
        CHECK (pillar IN (
            'decomposicao',
            'reconhecimento_padroes',
            'abstracao',
            'algoritmos'
        )),
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer VARCHAR(1) NOT NULL
        CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
    explanation TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar segurança em nível de linha
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- Permissões utilizadas pelo protótipo
GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.activities TO anon;

-- Políticas de acesso
DROP POLICY IF EXISTS "Permitir leitura pública das atividades"
ON public.activities;

CREATE POLICY "Permitir leitura pública das atividades"
ON public.activities
FOR SELECT TO anon
USING (true);

DROP POLICY IF EXISTS "Permitir cadastro público das atividades"
ON public.activities;

CREATE POLICY "Permitir cadastro público das atividades"
ON public.activities
FOR INSERT TO anon
WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir atualização pública das atividades"
ON public.activities;

CREATE POLICY "Permitir atualização pública das atividades"
ON public.activities
FOR UPDATE TO anon
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir exclusão pública das atividades"
ON public.activities;

CREATE POLICY "Permitir exclusão pública das atividades"
ON public.activities
FOR DELETE TO anon
USING (true);
