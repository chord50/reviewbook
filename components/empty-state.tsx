"use client"

import { BookOpen } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="rounded-full bg-muted p-6 mb-6">
        <BookOpen className="size-12 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2">
        아직 기록된 책이 없습니다
      </h3>
      <p className="text-muted-foreground max-w-sm">
        첫 번째 책을 추가해보세요!
      </p>
    </div>
  )
}
