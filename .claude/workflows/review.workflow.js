export const meta = {
  name: 'review',
  description: 'Revisa uma mudanca por dimensoes, verifica cada achado adversarialmente e sintetiza',
  phases: [
    { title: 'Revisar', detail: 'um agente por dimensao' },
    { title: 'Verificar', detail: 'ceticos tentam refutar cada achado' },
  ],
}

// args = { target?: string (o que revisar; default = git diff atual), guideline?: string }
const target = (args && args.target) || 'as mudancas atuais (rode git diff para ve-las)'
const guideline = (args && args.guideline) || '.claude/references/review-guideline-reference.md ou o guideline do projeto'

const DIMS = [
  { key: 'correcao', p: 'correcao e bugs: logica, nulos, contratos quebrados, casos de borda' },
  { key: 'arquitetura', p: 'arquitetura e fronteiras: viola modulo, acoplamento indevido' },
  { key: 'escopo', p: 'escopo estrito: algo fora do que o ticket pede' },
  { key: 'seguranca', p: 'seguranca: dados sensiveis, injection, secrets' },
]

const FINDINGS = {
  type: 'object',
  additionalProperties: false,
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          titulo: { type: 'string' },
          local: { type: 'string' },
          severidade: { type: 'string', enum: ['bloqueante', 'nao-bloqueante'] },
          correcao: { type: 'string' },
        },
        required: ['titulo', 'severidade'],
      },
    },
  },
  required: ['findings'],
}

const VERDICT = {
  type: 'object',
  additionalProperties: false,
  properties: { real: { type: 'boolean' }, motivo: { type: 'string' } },
  required: ['real'],
}

const reviewed = await pipeline(
  DIMS,
  (d) =>
    agent(`Revise ${target} pela dimensao "${d.p}". Guideline: ${guideline}. Liste os achados, com severidade.`,
      { label: `rev:${d.key}`, phase: 'Revisar', schema: FINDINGS }),
  (r) =>
    parallel((r.findings || []).map((f) => () =>
      agent(`Tente REFUTAR este achado (default: refutado se incerto). Achado: "${f.titulo}" em ${f.local || '?'}. E real?`,
        { label: `verif:${(f.titulo || '').slice(0, 30)}`, phase: 'Verificar', schema: VERDICT })
        .then((v) => ({ ...f, real: !!(v && v.real) }))
    ))
)

const confirmados = reviewed.flat().filter(Boolean).filter((f) => f.real)
const bloqueantes = confirmados.filter((f) => f.severidade === 'bloqueante')
log(`Achados confirmados: ${confirmados.length} | bloqueantes: ${bloqueantes.length}`)
return {
  veredito: bloqueantes.length ? 'REPROVADO' : 'APROVADO',
  bloqueantes,
  naoBloqueantes: confirmados.filter((f) => f.severidade !== 'bloqueante'),
}
