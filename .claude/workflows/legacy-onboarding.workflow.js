export const meta = {
  name: 'legacy-onboarding',
  description: 'Leitores read-only mapeiam modulos de um codebase legado em paralelo e sintetizam o entendimento',
  phases: [
    { title: 'Mapear', detail: 'um leitor read-only por modulo' },
    { title: 'Sintese', detail: 'consolida o mapa do sistema' },
  ],
}

// Read-only: nao altera codigo (legacy-codebase-onboarding: entender antes de mexer).
// args = { modules: [ "caminho/do/modulo", ... ], root?: string }

const modules = (args && args.modules) || []
if (!modules.length) {
  log('Passe args.modules = lista de pastas/modulos a mapear. Nada a fazer.')
  return { error: 'args.modules vazio' }
}

const MODULE_MAP = {
  type: 'object',
  additionalProperties: false,
  properties: {
    modulo: { type: 'string' },
    papel: { type: 'string' },
    fronteiras: { type: 'string' },
    debitos: { type: 'array', items: { type: 'string' } },
    ondeIaSePerde: { type: 'array', items: { type: 'string' } },
  },
  required: ['modulo', 'papel'],
}

const maps = (await parallel(
  modules.map((m) => () =>
    agent(
      `Leia o modulo "${m}" de forma READ-ONLY (nao altere nada). Descreva: papel no sistema, fronteiras/dependencias, ` +
      `debitos tecnicos visiveis, e onde a IA provavelmente se perde (o que so este projeto faz diferente). ` +
      (args.root ? `Raiz do projeto: ${args.root}.` : ''),
      { label: `mapear:${m}`, phase: 'Mapear', agentType: 'Explore', schema: MODULE_MAP }
    )
  )
)).filter(Boolean)

phase('Sintese')
const sintese = await agent(
  `Sintetize um mapa do sistema a partir destes modulos (JSON):\n${JSON.stringify(maps, null, 1)}\n` +
  `Entregue: (1) visao geral do sistema, (2) um AGENTS.md inicial curto, (3) um plano de refatoracao FASEADO por modulo/debito. ` +
  `NAO proponha tocar codigo agora.`,
  { label: 'sintese', phase: 'Sintese' }
)

return { mapaPorModulo: maps, sintese }
