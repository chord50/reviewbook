"use client"

import { BookOpen, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onAddBook: () => void
}

export function Header({ onAddBook }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <BookOpen className="size-6 text-primary" />
          <h1 className="text-xl font-semibold tracking-tight">
            나만의 독서 노트
          </h1>
        </div>
        <Button onClick={onAddBook} className="gap-2">
          <Plus className="size-4" />
          <span className="hidden sm:inline">새 책 추가하기</span>
          <span className="sm:hidden">추가</span>
        </Button>
      </div>
    </header>
  )
}
