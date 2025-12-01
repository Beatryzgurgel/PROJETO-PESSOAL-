import { Router, Request, Response } from 'express'
import * as fs from 'fs'
import * as path from 'path'

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

const router = Router()
const dataPath = path.join(__dirname, '../../data/books.json')

const readBooks = (): Book[] => {
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify([]))
  }
  const data = fs.readFileSync(dataPath, 'utf-8')
  return JSON.parse(data)
}

const writeBooks = (books: Book[]): void => {
  fs.writeFileSync(dataPath, JSON.stringify(books, null, 2))
}

router.get('/', (req: Request, res: Response) => {
  const books = readBooks()
  res.json(books)
})

router.post('/', (req: Request, res: Response) => {
  const { title, author, year }: { title: string; author: string; year: number } = req.body
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'Título, autor e ano são obrigatórios' })
  }
  const books = readBooks()
  const newBook: Book = {
    id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author,
    year
  }
  books.push(newBook)
  writeBooks(books)
  res.status(201).json(newBook)
})

router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const { title, author, year }: { title?: string; author?: string; year?: number } = req.body
  const books = readBooks()
  const bookIndex = books.findIndex(b => b.id === id)
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Livro não encontrado' })
  }
  if (title) books[bookIndex].title = title
  if (author) books[bookIndex].author = author
  if (year) books[bookIndex].year = year
  writeBooks(books)
  res.json(books[bookIndex])
})

router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  const books = readBooks()
  const filteredBooks = books.filter(b => b.id !== id)
  if (filteredBooks.length === books.length) {
    return res.status(404).json({ error: 'Livro não encontrado' })
  }
  writeBooks(filteredBooks)
  res.json({ message: 'Livro deletado com sucesso' })
})

export default router