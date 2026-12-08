import math

tableau_test = [1, 4, 8, 6, 3, 12, 5, 9, 22, 11, 14, 2, 19, 17, 13, 10, 7]


def permuter(tab: list, a: int, b: int) -> None:
  tab[a], tab[b] = tab[b], tab[a]


def mediant(tab: list, a: int, b: int, c: int) -> int:
  """Renvoie l'INDICE (parmi a, b, c) de la valeur médiane."""
  x, y, z = tab[a], tab[b], tab[c]
  if x <= y <= z or z <= y <= x:
    return b
  if y <= x <= z or z <= x <= y:
    return a
  return c


def partition(tab: list, i: int, j: int) -> int:
  permuter(tab, i, mediant(tab, i, j, (i + j) // 2))
  l = i + 1
  k = j

  while l <= k:
    while l <= k and tab[k] > tab[i]:
      k -= 1
    while l <= k and tab[l] <= tab[i]:
      l += 1
    if l < k:
      permuter(tab, l, k)
      l += 1
      k -= 1

  permuter(tab, i, k)  
  return k


# --- fonctions de Tri par Tas  ---

def Retirer_max_tas(t: list, p: int) -> tuple[int, int]:
  maximum = t[1]
  t[1] = t[p]
  p = p - 1
  i = 1
  fini = False

  while (i <= (p // 2)) and not fini:
    if (p == 2 * i) or (t[2 * i] > t[2 * i + 1]):
      j = 2 * i
    else:
      j = 2 * i + 1

    if t[i] < t[j]:
      permuter(t, i, j)
      i = j
    else:
      fini = True

  return p, maximum


def AjouterTas(tab: list, p: int, x: int) -> int:
  p = p + 1
  tab[p] = x
  i = p
  while i > 1 and tab[i // 2] < tab[i]:
    permuter(tab, i, i // 2)
    i = i // 2
  return p



def tri_tas_intervalle(tab: list, i: int, j: int) -> None:
  sous_tab = [None] + tab[i : j + 1]
  n = len(sous_tab) - 1
  p = 0
  while p < n:
    p = AjouterTas(sous_tab, p, sous_tab[p + 1])
  while p > 1:
    p, maximum = Retirer_max_tas(sous_tab, p)
    sous_tab[p + 1] = maximum
  tab[i : j + 1] = sous_tab[1:]


# --- Tri par insertion sur un intervalle [i, j] ---

def tri_insertion_intervalle(tab: list, i: int, j: int) -> None:
  for x in range(i + 1, j + 1):
    val = tab[x]
    k = x - 1
    while k >= i and tab[k] > val:
      tab[k + 1] = tab[k]
      k -= 1
    tab[k + 1] = val


# --- Algorithme principal Introsort ---

def introsort_rec(tab: list, i: int, j: int, profondeur_limite: int):
  taille = j - i + 1

  # 1. Si l'intervalle est petit (< 16), on utilise le tri par insertion
  if taille < 16:
    tri_insertion_intervalle(tab, i, j)
    return

  # 2. Si la profondeur maximale est atteinte, on bascule sur le tri par tas
  if profondeur_limite <= 0:
    tri_tas_intervalle(tab, i, j)
    return

  # 3. Sinon, on applique votre tri rapide 
  if i < j:
    k = partition(tab, i, j)
    introsort_rec(tab, i, k - 1, profondeur_limite - 1)
    introsort_rec(tab, k + 1, j, profondeur_limite - 1)


def introsort(tab: list):
  n = len(tab)
  if n <= 1:
    return
  # Profondeur limite = 2 * log2(N) (avec K = 2)
  profondeur_limite = int(2 * math.log2(n))
  introsort_rec(tab, 0, n - 1, profondeur_limite)


# Test final
introsort(tableau_test)
print("Tableau trié par Introsort :", tableau_test)






### POUR LES TESTS ET DEBUGS

import random

def executer_tests():
    # 1. Cas limites (vide et 1 élément)
    t_vide = []
    introsort(t_vide)
    assert t_vide == [], "Erreur sur tableau vide"

    t_un = [42]
    introsort(t_un)
    assert t_un == [42], "Erreur sur 1 élément"

    # 2. Petit tableau (< 16 éléments) -> déclenche uniquement le tri par insertion
    t_petit = [15, 3, 9, 8, 5, 2, 7, 1, 6, 4]
    introsort(t_petit)
    assert t_petit == sorted(t_petit), "Erreur sur petit tableau"

    # 3. Tableau déjà trié et inversé -> teste l'efficacité du pivot médian
    t_trie = list(range(50))
    introsort(t_trie)
    assert t_trie == list(range(50)), "Erreur sur tableau déjà trié"

    t_inverse = list(range(50, 0, -1))
    introsort(t_inverse)
    assert t_inverse == sorted(t_inverse), "Erreur sur tableau inversé"

    # 4. Nombreux doublons -> teste la robustesse de la partition
    t_doublons = [5, 2, 5, 1, 2, 5, 5, 1, 2, 5, 1, 1, 2, 5, 2, 1, 5, 2]
    introsort(t_doublons)
    assert t_doublons == sorted(t_doublons), "Erreur sur doublons"

    # 5. Nombres négatifs et zéros
    t_negatifs = [-10, 0, 5, -3, -10, 8, 2, -1, 0, 12, -7, 4, 9, -2, 3, -5, 1]
    introsort(t_negatifs)
    assert t_negatifs == sorted(t_negatifs), "Erreur sur nombres négatifs"

    # 6. Grand tableau aléatoire (1000 éléments) -> combine Quicksort + Insertion
    t_grand = [random.randint(-1000, 1000) for _ in range(1000)]
    attendu = sorted(t_grand)
    introsort(t_grand)
    assert t_grand == attendu, "Erreur sur grand tableau aléatoire"

    # 7. Forçage du basculement vers le Tri par Tas (profondeur_limite = 0)
    t_tas = [random.randint(1, 500) for _ in range(40)]
    attendu_tas = sorted(t_tas)
    introsort_rec(t_tas, 0, len(t_tas) - 1, profondeur_limite=0)
    assert t_tas == attendu_tas, "Erreur lors du basculement sur le tri par tas"

    print("Tous les tests (7/7) sont passés avec succès !")

executer_tests()