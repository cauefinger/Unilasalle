from dataclasses import dataclass


@dataclass
class Livro:
    titulo: str
    autor: str
    ano_publicacao: int


def ler_livro(numero):
    print(f"--- Cadastro do Livro {numero} ---")
    titulo = input("Digite o título do livro: ")
    autor = input("Digite o autor do livro: ")
    ano = int(input("Digite o ano de publicação: "))
    print()
    return Livro(titulo, autor, ano)


livro1 = ler_livro(1)
livro2 = ler_livro(2)

print("=========================")
print("        RESULTADO")
print("=========================")

if livro1.ano_publicacao < livro2.ano_publicacao:
    mais_antigo = livro1
elif livro2.ano_publicacao < livro1.ano_publicacao:
    mais_antigo = livro2
else:
    mais_antigo = None

if mais_antigo:
    print(f"O livro mais antigo é '{mais_antigo.titulo}', publicado em {mais_antigo.ano_publicacao}")
else:
    print("Os dois livros foram publicados no mesmo ano.")
