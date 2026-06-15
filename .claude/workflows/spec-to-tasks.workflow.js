export const meta = {
  name: 'spec-to-tasks',
  description: 'Implementa em paralelo tasks JA APROVADAS, cada uma isolada num worktree, e valida cada uma',
  phases: [
    { title: 'Implementar e validar', detail: 'um agente por task, em worktree, implementa e roda o comando de aceite' },
  ],
}

// PRE-REQUISITO (in-loop): a decomposicao/plano ja foi aprovado por humano (plan-before-implement).
// Este workflow executa o mecanico aprovado; NAO decide produto. O humano revisa/mergeia os worktrees depois.
// args = { tasks: [ { id, spec, files: [..], validateCmd } ], guideline?: string }

const tasks = (args && args.tasks) || []
if (!tasks.length) {
  log('Sem args.tasks. Passe a lista de tasks aprovadas. Nada a fazer.')
  return { error: 'args.tasks vazio' }
}

const TASK_RESULT = {
  type: 'object',
  additionalProperties: false,
  properties: {
    taskId: { type: 'string' },
    resumo: { type: 'string' },
    validou: { type: 'boolean' },
    exitInfo: { type: 'string' },
  },
  required: ['taskId', 'resumo', 'validou'],
}

phase('Implementar e validar')
const results = (await parallel(
  tasks.map((task) => () =>
    agent(
      `Implemente APENAS esta task aprovada, sem expandir o escopo, seguindo os padroes do projeto.\n` +
      `Task id: ${task.id}\n` +
      `Spec: ${task.spec}\n` +
      `Arquivos no escopo: ${(task.files || []).join(', ') || '(defina)'}\n` +
      (args.guideline ? `Guideline: ${args.guideline}\n` : '') +
      `Ao terminar, rode o comando de aceite e reporte exit code: ${task.validateCmd || '(defina teste/lint do projeto)'}\n` +
      `Retorne taskId, um resumo do que mudou, se validou (passou) e o exitInfo.`,
      { label: `task:${task.id}`, phase: 'Implementar e validar', isolation: 'worktree', schema: TASK_RESULT }
    )
  )
)).filter(Boolean)

const falhas = results.filter((r) => !r.validou)
log(`Tasks: ${results.length} | falhas de validacao: ${falhas.length}`)
return { results, falhas }
