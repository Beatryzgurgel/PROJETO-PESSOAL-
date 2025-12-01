import express from 'express'
import helmet from 'helmet'
import booksRouter from './routes/book'

const app = express()
const PORT = process.env.PORT || 3000

app.use(helmet())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Bem-vindo à API da Biblioteca de Livros!',
    instructions: {
      'GET /books': 'Listar todos os livros',
      'POST /books': 'Adicionar um livro (envie JSON: {title, author, year})',
      'PUT /books/:id': 'Atualizar um livro por ID',
      'DELETE /books/:id': 'Deletar um livro por ID'
    }
  })
})

app.use('/books', booksRouter)

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})