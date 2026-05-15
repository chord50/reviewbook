"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { BookList } from "@/components/book-list"
import { BookDialog } from "@/components/book-dialog"
import type { Book } from "@/components/book-card"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"

export default function ReadingLogPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      setIsLoading(true)
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        throw error
      }
      
      if (data) {
        setBooks(data as Book[])
      }
    } catch (error) {
      console.error("Error fetching books:", error)
      toast.error("책 목록을 불러오는데 실패했습니다.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddBook = () => {
    setEditingBook(null)
    setDialogOpen(true)
  }

  const handleEditBook = (book: Book) => {
    setEditingBook(book)
    setDialogOpen(true)
  }

  const handleDeleteBook = async (id: string) => {
    try {
      // Optimistic UI update
      const previousBooks = [...books]
      setBooks((prev) => prev.filter((book) => book.id !== id))
      
      const { error } = await supabase.from('books').delete().eq('id', id)
      
      if (error) {
        // Revert on error
        setBooks(previousBooks)
        throw error
      }
      toast.success("책이 성공적으로 삭제되었습니다.")
    } catch (error) {
      console.error("Error deleting book:", error)
      toast.error("책 삭제에 실패했습니다.")
    }
  }

  const handleSaveBook = async (bookData: Omit<Book, "id"> & { id?: string }) => {
    try {
      if (bookData.id) {
        // Update existing book
        const { error } = await supabase
          .from('books')
          .update({
            title: bookData.title,
            author: bookData.author,
            rating: bookData.rating,
            memo: bookData.memo
          })
          .eq('id', bookData.id)
          
        if (error) throw error
        
        setBooks((prev) =>
          prev.map((book) =>
            book.id === bookData.id ? { ...book, ...bookData } as Book : book
          )
        )
        toast.success("수정되었습니다.")
      } else {
        // Add new book
        const { data, error } = await supabase
          .from('books')
          .insert([{
            title: bookData.title,
            author: bookData.author,
            rating: bookData.rating,
            memo: bookData.memo
          }])
          .select()
          .single()
          
        if (error) throw error
        
        setBooks((prev) => [data as Book, ...prev])
        toast.success("새 책이 추가되었습니다.")
      }
      setEditingBook(null)
      setDialogOpen(false)
    } catch (error) {
      console.error("Error saving book:", error)
      toast.error("저장에 실패했습니다.")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAddBook={handleAddBook} />
      <main className="flex-1 container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center items-center py-20 text-muted-foreground">
            <div className="animate-pulse flex flex-col items-center gap-4">
              <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p>책 목록을 불러오는 중입니다...</p>
            </div>
          </div>
        ) : (
          <BookList
            books={books}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
          />
        )}
      </main>
      <BookDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSaveBook}
        editingBook={editingBook}
      />
    </div>
  )
}
