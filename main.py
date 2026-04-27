from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models
import schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API da Biblioteca")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/livros", response_model=list[schemas.LivroResponse])
def listar_livros(db: Session = Depends(get_db)):
    return db.query(models.Livro).all()

@app.post("/livros", response_model=schemas.LivroResponse)
def criar_livro(livro: schemas.LivroCreate, db: Session = Depends(get_db)):
    novo_livro = models.Livro(**livro.dict())
    db.add(novo_livro)
    db.commit()
    db.refresh(novo_livro)
    return novo_livro

@app.put("/livros/{livro_id}", response_model=schemas.LivroResponse)
def atualizar_livro(livro_id: int, livro: schemas.LivroCreate, db: Session = Depends(get_db)):
    livro_db = db.query(models.Livro).filter(models.Livro.id == livro_id).first()

    if not livro_db:
        raise HTTPException(status_code=404, detail="Livro não encontrado")

    livro_db.autor = livro.autor
    livro_db.titulo = livro.titulo
    livro_db.ano = livro.ano
    livro_db.editora = livro.editora
    livro_db.localizacao = livro.localizacao
    livro_db.edicao = livro.edicao

    db.commit()
    db.refresh(livro_db)
    return livro_db

@app.delete("/livros/{livro_id}")
def deletar_livro(livro_id: int, db: Session = Depends(get_db)):
    livro_db = db.query(models.Livro).filter(models.Livro.id == livro_id).first()

    if not livro_db:
        raise HTTPException(status_code=404, detail="Livro não encontrado")

    db.delete(livro_db)
    db.commit()
    return {"mensagem": "Livro deletado com sucesso"}