"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { TaskFormData } from "@/types";

interface TaskFormProps {
  initialData?: TaskFormData;
  onSubmit: (data: TaskFormData) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
  submitLabel = "Create Task",
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: initialData || {
      title: "",
      description: "",
    },
  });

  const descriptionValue = watch("description", "");

  const handleFormSubmit = async (data: TaskFormData) => {
    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm"
    >
      {/* Title */}
      <Input
        label="Task Title"
        placeholder="e.g. Finish dashboard UI"
        error={errors.title?.message}
        disabled={isSubmitting}
        className="text-base"
        {...register("title", {
          required: "Title is required",
          maxLength: {
            value: 255,
            message: "Title must be less than 255 characters",
          },
          validate: (value) =>
            value.trim().length > 0 || "Title cannot be empty",
        })}
      />

      {/* Description */}
      <div className="w-full space-y-1">
        <div className="flex items-center justify-between">
          <label
            htmlFor="description"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Description
          </label>
          <span className="text-xs text-zinc-400">
            {descriptionValue?.length || 0}/1000
          </span>
        </div>

        <textarea
          id="description"
          rows={4}
          placeholder="Add details, notes or links..."
          disabled={isSubmitting}
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
          {...register("description", {
            maxLength: {
              value: 1000,
              message: "Description must be less than 1000 characters",
            },
          })}
        />

        {errors.description && (
          <p className="text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          isLoading={isSubmitting}
          className="rounded-xl px-6"
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
