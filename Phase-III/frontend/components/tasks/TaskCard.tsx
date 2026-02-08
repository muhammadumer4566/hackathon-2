"use client";

import { useState } from "react";
import { Task } from "@/types";
import { cn, formatRelativeTime } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number) => Promise<void>;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const [isToggling, setIsToggling] = useState(false);

  const handleToggle = async () => {
    setIsToggling(true);
    try {
      await onToggleComplete(task.id);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div
      className={cn(
        "group relative rounded-2xl border bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-4 transition-all",
        "hover:shadow-md hover:-translate-y-[1px]",
        task.is_completed
          ? "border-zinc-200 dark:border-zinc-800 opacity-70"
          : "border-zinc-200 dark:border-zinc-700"
      )}
    >
      <div className="flex gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          disabled={isToggling}
          className={cn(
            "mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
            "focus:outline-none focus:ring-2 focus:ring-blue-500",
            task.is_completed
              ? "bg-blue-600 border-blue-600 scale-110"
              : "border-zinc-300 dark:border-zinc-600 hover:border-blue-400",
            isToggling && "opacity-50 cursor-wait"
          )}
          aria-label={
            task.is_completed ? "Mark as incomplete" : "Mark as complete"
          }
        >
          {task.is_completed && (
            <svg
              className="h-3.5 w-3.5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={cn(
              "text-sm font-semibold tracking-tight",
              task.is_completed
                ? "line-through text-zinc-500"
                : "text-zinc-900 dark:text-zinc-100"
            )}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              className={cn(
                "mt-1 text-sm leading-relaxed",
                task.is_completed
                  ? "text-zinc-400"
                  : "text-zinc-600 dark:text-zinc-400"
              )}
            >
              {task.description}
            </p>
          )}

          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
            <span>{formatRelativeTime(task.updated_at)}</span>
            {task.is_completed && (
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                Completed
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-start gap-1 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={() => onEdit(task)}
            className="rounded-xl p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition"
            aria-label="Edit task"
          >
            ✏️
          </button>

          <button
            onClick={() => onDelete(task)}
            className="rounded-xl p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition"
            aria-label="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
