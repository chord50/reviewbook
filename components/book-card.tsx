"use client"

import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/star-rating"
import { Pencil, Trash2 } from "lucide-react"

export interface Book {
  id: string
  title: string
  author: string
  rating: number
  memo: string
}

interface BookCardProps {
  book: Book
  onEdit: (book: Book) => void
  onDelete: (id: string) => void
}

export function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <Card className="group relative transition-all hover:shadow-md">
      <CardHeader>
        <CardTitle className="text-lg leading-snug text-balance pr-16">
          {book.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{book.author}</p>
        <CardAction>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={() => onEdit(book)}
              aria-label="수정"
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => onDelete(book.id)}
              aria-label="삭제"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-3">
        <StarRating rating={book.rating} readonly size="sm" />
        {book.memo && (
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {book.memo}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
