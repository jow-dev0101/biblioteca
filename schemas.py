from pydantic import BaseModel

class LivroBase(BaseModel):
    autor: str
    titulo: str
    ano: int
    editora: str
    localizacao: str
    edicao: str

class LivroCreate(LivroBase):
    pass

class LivroResponse(LivroBase):
    id: int

    class Config:
        from_attributes = True