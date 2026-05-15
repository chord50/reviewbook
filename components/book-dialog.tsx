"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { StarRating } from "@/components/star-rating"
import type { Book } from "@/components/book-card"

interface BookDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (book: Omit<Book, "id"> & { id?: string }) => void
  editingBook?: Book | null
}

export function BookDialog({
  open,
  onOpenChange,
  onSave,
  editingBook,
}: BookDialogProps) {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [rating, setRating] = useState(0)
  const [memo, setMemo] = useState("")

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title)
      setAuthor(editingBook.author)
      setRating(editingBook.rating)
      setMemo(editingBook.memo)
    } else {
      setTitle("")
      setAuthor("")
      setRating(0)
      setMemo("")
    }
  }, [editingBook, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !author.trim()) return

    onSave({
      id: editingBook?.id,
      title: title.trim(),
      author: author.trim(),
      rating,
      memo: memo.trim(),
    })

    onOpenChange(false)
  }

  const isEditing = !!editingBook

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "책 정보 수정" : "새 책 추가하기"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="title">책 제목</Label>
            <Input
              id="title"
              placeholder="책 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="author">저자</Label>
            <Input
              id="author"
              placeholder="저자 이름을 입력하세요"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>별점</Label>
            <StarRating rating={rating} onRatingChange={setRating} size="lg" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="memo">메모</Label>
            <Textarea
              id="memo"
              placeholder="책에 대한 감상이나 인상 깊은 문구를 남겨보세요"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              취소
            </Button>
            <Button type="submit">저장</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
