from sqlalchemy import Column, Integer, String
from database import Base

class Livro(Base):
    __tablename__ = "livros"

    id = Column(Integer, primary_key=True, index=True)
    autor = Column(String(150), nullable=False)
    titulo = Column(String(200), nullable=False)
    ano = Column(Integer, nullable=False)
    editora = Column(String(150), nullable=False)
    localizacao = Column(String(150), nullable=False)
    edicao = Column(String(50), nullable=False)