import type { Task } from '@/services/taskService'

interface TaskSummaryProps {
  tasks: Task[]
}

export function TaskSummary({ tasks }: TaskSummaryProps) {
  const totalCount = tasks.length
  const openCount = tasks.filter(task => !task.completed).length
  const doneCount = totalCount - openCount
  const summaryItems = [
    {
      label: 'Total',
      count: totalCount,
      className: 'border-craft-blue/30 bg-craft-blue/5',
      countClassName: 'text-craft-blue',
    },
    {
      label: 'Open',
      count: openCount,
      className: 'border-[#774DB9]/30 bg-[#774DB9]/5',
      countClassName: 'text-[#774DB9]',
    },
    {
      label: 'Done',
      count: doneCount,
      className: 'border-craft-pink/30 bg-craft-pink/5',
      countClassName: 'text-craft-pink',
    },
  ]

  return (
    <div role="group" aria-label="Task summary" className="grid grid-cols-3 gap-3">
      {summaryItems.map(({ label, count, className, countClassName }) => (
        <div
          key={label}
          className={`rounded-md border p-3 text-center ${className}`}
        >
          <p className="text-sm text-gray-500">{label}</p>
          <p className={`text-2xl font-semibold ${countClassName}`}>{count}</p>
        </div>
      ))}
    </div>
  )
}
