# ==========================================
# ÁREA DE TRABALHO DO ALUNO
# ==========================================

def gerar_login(nome, sobrenome):
    login = nome[:3] + "." + sobrenome[:3]
    return login.lower()


# ==========================================
# ÁREA DE TESTES (Baseada apenas em IF e ELSE)
# ==========================================

print("Começando os testes do seu sistema...\n")

# Teste 1
resultado1 = gerar_login("Roberto", "Santos")

if resultado1 == "rob.san":
    print("✅ Teste 1 passou!")
else:
    print(f"❌ Teste 1 falhou! Esperado: 'rob.san', mas seu código retornou: '{resultado1}'")


# Teste 2
resultado2 = gerar_login("ANA", "LIMA")

if resultado2 == "ana.lim":
    print("✅ Teste 2 passou!")
else:
    print(f"❌ Teste 2 falhou! Esperado: 'ana.lim', mas seu código retornou: '{resultado2}'")


# Teste 3
resultado3 = gerar_login("Gabriel", "Costa")

if resultado3 == "gab.cos":
    print("✅ Teste 3 passou!")
else:
    print(f"❌ Teste 3 falhou! Esperado: 'gab.cos', mas seu código retornou: '{resultado3}'")


print("\nSe todos os testes exibiram ✅, seu código está perfeito!")