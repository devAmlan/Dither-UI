import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2Icon, CircleDashedIcon, LoaderIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

export type AgentTaskStatus = "pending" | "in-progress" | "completed"

export type AgentTask = {
  id: string
  title: string
}

export type AgentTaskListProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The tasks to list, in order. */
  tasks: AgentTask[]
  /** ms spent "working" on each task before moving to the next */
  stepDuration?: number
  /** ms the fully-completed state is held before the cycle restarts */
  holdDuration?: number
}

function AgentTaskList({
  tasks,
  stepDuration = 1800,
  holdDuration = 2200,
  className,
  ...props
}: AgentTaskListProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [done, setDone] = React.useState(false)

  React.useEffect(() => {
    if (tasks.length === 0) return

    const delay = done ? holdDuration : stepDuration
    const timer = setTimeout(() => {
      if (done) {
        setDone(false)
        setActiveIndex(0)
        return
      }
      if (activeIndex === tasks.length - 1) {
        setDone(true)
        return
      }
      setActiveIndex((index) => index + 1)
    }, delay)

    return () => clearTimeout(timer)
  }, [activeIndex, done, tasks.length, stepDuration, holdDuration])

  function statusFor(index: number): AgentTaskStatus {
    if (done || index < activeIndex) return "completed"
    if (index === activeIndex) return "in-progress"
    return "pending"
  }

  const completed = done ? tasks.length : activeIndex

  return (
    <div data-slot="agent-task-list" className={cn("w-full", className)} {...props}>
      <div className="mb-4 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">Agent is Performing Task</span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {tasks.map((task, index) => (
              <motion.span
                key={task.id}
                layout
                animate={{ scale: statusFor(index) === "completed" ? 1 : 0.7 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className={cn(
                  "size-1.5 rounded-full",
                  statusFor(index) !== "completed"
                    ? "bg-muted"
                    : done
                      ? "bg-status-good"
                      : "bg-primary"
                )}
              />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={completed}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className={cn(done ? "font-medium text-status-good" : "text-muted-foreground")}
            >
              {completed}/{tasks.length}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <ul className="flex flex-col gap-0.5">
        {tasks.map((task, index) => {
          const status = statusFor(index)
          return (
            <li
              key={task.id}
              data-slot="agent-task-list-item"
              className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "completed" ? (
                  <motion.span
                    key="completed"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex shrink-0"
                  >
                    <CheckCircle2Icon
                      className={cn("size-4", done ? "text-status-good" : "text-primary")}
                    />
                  </motion.span>
                ) : status === "in-progress" ? (
                  <motion.span
                    key="in-progress"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex shrink-0"
                  >
                    <LoaderIcon className="size-4 animate-spin text-muted-foreground" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="pending"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex shrink-0"
                  >
                    <CircleDashedIcon className="size-4 text-muted-foreground" />
                  </motion.span>
                )}
              </AnimatePresence>
              {status === "in-progress" ? (
                <TextShimmer duration={1400}>{task.title}</TextShimmer>
              ) : (
                <span
                  className={cn(
                    status === "completed" && "text-muted-foreground line-through",
                    status === "pending" && "text-muted-foreground"
                  )}
                >
                  {task.title}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { AgentTaskList }
