
-- ==========================================
-- QUIZKIDS - ESTRUTURA DO BANCO DE DADOS
-- ==========================================

CREATE TABLE IF NOT EXISTS public.activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    pillar VARCHAR(50) NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer VARCHAR(1) NOT NULL,
    explanation TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT pilar_valido
        CHECK (pillar IN (
            'decomposicao',
            'reconhecimento_padroes',
            'abstracao',
            'algoritmos'
        )),

    CONSTRAINT resposta_valida
        CHECK (correct_answer IN ('A', 'B', 'C', 'D'))
);

-- Habilitar segurança em nível de linha
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- Permissões para o papel anon
GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.activities TO anon;

-- Política de consulta
DROP POLICY IF EXISTS "Consultar atividades"
ON public.activities;

CREATE POLICY "Consultar atividades"
ON public.activities
FOR SELECT TO anon
USING (true);

-- Política de cadastro
DROP POLICY IF EXISTS "Cadastrar atividades"
ON public.activities;

CREATE POLICY "Cadastrar atividades"
ON public.activities
FOR INSERT TO anon
WITH CHECK (true);

-- Política de edição
DROP POLICY IF EXISTS "Editar atividades"
ON public.activities;

CREATE POLICY "Editar atividades"
ON public.activities
FOR UPDATE TO anon
USING (true)
WITH CHECK (true);

-- Política de exclusão
DROP POLICY IF EXISTS "Excluir atividades"
ON public.activities;

CREATE POLICY "Excluir atividades"
ON public.activities
FOR DELETE TO anon
USING (true);
