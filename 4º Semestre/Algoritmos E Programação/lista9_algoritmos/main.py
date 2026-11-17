# Lista de Exercícios 9 – Matrizes em Python
# Exercícios resolvidos: 2, 3, 4, 7, 8, 10, 11, 12, 13 e 19


def ler_matriz(nome, linhas, colunas, tipo=int):
    """Lê uma matriz linha por linha, elemento por elemento."""
    matriz = []
    for i in range(linhas):
        linha = []
        for j in range(colunas):
            linha.append(tipo(input(f"{nome}[{i + 1}][{j + 1}]: ")))
        matriz.append(linha)
    return matriz


def imprimir_matriz(titulo, matriz):
    print(f"\n{titulo}")
    for linha in matriz:
        print(" ".join(f"{valor:>7}" for valor in linha))


def exercicio_2():
    # Gera matriz 10x10 com os valores 1 a 100 (sem ler)
    matriz = [[i * 10 + j + 1 for j in range(10)] for i in range(10)]
    imprimir_matriz("Matriz 10x10 (1 a 100):", matriz)


def exercicio_3():
    # Matriz identidade 7x7
    mi = [[1 if i == j else 0 for j in range(7)] for i in range(7)]
    imprimir_matriz("Matriz identidade 7x7:", mi)


def exercicio_4():
    # Vetor C com a quantidade de negativos de cada linha de M(6x8)
    m = ler_matriz("M", 6, 8)
    c = [sum(1 for v in linha if v < 0) for linha in m]
    imprimir_matriz("Matriz M:", m)
    print("\nVetor C (negativos por linha):", c)


def exercicio_7():
    # Vetor S com a soma de cada linha de M(4x7)
    m = ler_matriz("M", 4, 7)
    s = [sum(linha) for linha in m]
    imprimir_matriz("Matriz M:", m)
    print("\nVetor S (soma das linhas):", s)


def exercicio_8():
    # Matriz S = A + B (5x5)
    a = ler_matriz("A", 5, 5)
    b = ler_matriz("B", 5, 5)
    s = [[a[i][j] + b[i][j] for j in range(5)] for i in range(5)]
    imprimir_matriz("Matriz S = A + B:", s)


def exercicio_10():
    # Vetores SL e SC com somas das linhas e colunas de M(5x5)
    m = ler_matriz("M", 5, 5)
    sl = [sum(linha) for linha in m]
    sc = [sum(m[i][j] for i in range(5)) for j in range(5)]
    imprimir_matriz("Matriz M:", m)
    print("\nVetor SL (soma das linhas):", sl)
    print("Vetor SC (soma das colunas):", sc)


def exercicio_11():
    # Multiplica M(6x6) por A e coloca o resultado no vetor V(36)
    m = ler_matriz("M", 6, 6)
    a = int(input("Valor A: "))
    v = [valor * a for linha in m for valor in linha]
    print("\nVetor V:", v)


def exercicio_12():
    # Soma acima e abaixo da diagonal principal (10x10)
    m = ler_matriz("M", 10, 10)
    acima = sum(m[i][j] for i in range(10) for j in range(10) if j > i)
    abaixo = sum(m[i][j] for i in range(10) for j in range(10) if j < i)
    print(f"\na) Soma acima da diagonal principal: {acima}")
    print(f"b) Soma abaixo da diagonal principal: {abaixo}")


def exercicio_13():
    # Somas da linha 4, coluna 2, diagonal principal e total de M(5x5)
    m = ler_matriz("M", 5, 5)
    linha4 = sum(m[3])
    coluna2 = sum(m[i][1] for i in range(5))
    diagonal = sum(m[i][i] for i in range(5))
    total = sum(sum(linha) for linha in m)
    imprimir_matriz("Matriz M:", m)
    print(f"\na) Soma da linha 4: {linha4}")
    print(f"b) Soma da coluna 2: {coluna2}")
    print(f"c) Soma da diagonal principal: {diagonal}")
    print(f"d) Soma de todos os elementos: {total}")


def exercicio_19():
    # Multiplica a diagonal principal pela média da diagonal secundária (3x3)
    m = ler_matriz("M", 3, 3)
    media = sum(m[i][2 - i] for i in range(3)) / 3
    for i in range(3):
        m[i][i] *= media
    print(f"\nMédia da diagonal secundária: {media:.2f}")
    imprimir_matriz("Matriz após a multiplicação:", m)


EXERCICIOS = {
    2: exercicio_2,
    3: exercicio_3,
    4: exercicio_4,
    7: exercicio_7,
    8: exercicio_8,
    10: exercicio_10,
    11: exercicio_11,
    12: exercicio_12,
    13: exercicio_13,
    19: exercicio_19,
}


def main():
    while True:
        print("\nExercícios disponíveis:", ", ".join(map(str, EXERCICIOS)))
        escolha = input("Número do exercício (0 para sair): ")
        if escolha == "0":
            break
        if escolha.isdigit() and int(escolha) in EXERCICIOS:
            EXERCICIOS[int(escolha)]()
        else:
            print("Exercício inválido.")


if __name__ == "__main__":
    main()
