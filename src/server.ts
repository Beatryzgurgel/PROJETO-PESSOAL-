import express from 'express'
import helmet from 'helmet'
import booksRouter from './routes/book'

const server = express()
const PORT = process.env.PORT || 3000

server.use(helmet())
server.use(express.json())

server.get('/', (req, res) => {
  res.json({
    message: 'Bem-vindo à API da Biblioteca de Livros',
    instructions: {
      'GET /books': 'Listar todos os livros',
      'GET /books/add?title=...&author=...&year=...': 'Adicionar um livro pela URL',
      'PUT /books/:id': 'Atualizar um livro pelo ID usando JSON no body',
      'DELETE /books/:id': 'Deletar um livro pelo ID'
    }
  })
})

server.use('/books', booksRouter)

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
