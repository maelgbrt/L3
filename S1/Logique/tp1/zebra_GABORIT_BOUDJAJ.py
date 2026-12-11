#!/usr/bin/env python3

###
# tous les attribut que l'on peut associer à un emplacement
things = [
    # type de maison
    ["blanche", "bois", "brique", "immeuble", "jaune"],

    # animal
    ["chat", "hamster", "poisson", "tortue", "zebre"],

    # profession
    ["architecte", "boulanger", "chercheur", "footballeur", "musicien"],

    # boisson
    ["biere", "eau", "soda", "the", "whisky"],

    # style de musique
    ["chanson", "classique", "hardrock", "hiphop", "jazz"],
]


def check(a: str) -> None:
    """vérifie que l'argument apparait bien dans les ``things``"""
    from sys import exit, stderr
    for L in things:
        if a in L:
            return
    print(f">>> Problem, the thing '{a}' doesn't exist", file=stderr)
    exit(1)


def same_position(a: str, b: str) -> None:
    """ajoute les clauses correspondant à 'a et b sont au meme endroit'"""
    check(a)
    check(b)
    for i in range(1, 6):
        print(f"-E_{i}_{a} E_{i}_{b}")
        print(f"-E_{i}_{b} E_{i}_{a}")


def left_of(a: str, b: str) -> None:
    """ajoute les clauses correspondant à 'a est juste à gauche de b'"""
    check(a)
    check(b)
    for i in range(1, 5):
        print(f"-E_{i}_{a} E_{i+1}_{b}")
    print(f"-E_5_{a}") # a ne peut pas être tout a droite

def next_to(a: str, b: str) -> None:
    """ajoute les clauses correspondant à 'a est voisin b'"""
    check(a)
    check(b)
    print(f"-E_1_{a} E_2_{b}")
    for i in range(2, 5):
        print(f"-E_{i}_{a} E_{i-1}_{b} E_{i+1}_{b}")
    print(f"-E_5_{a} E_4_{b}")


def exact(i: int, a: str) -> None:
    """ajoute les clauses correspondant à 'a est à l'emplacement i'"""
    check(a)
    print(f"E_{i}_{a}")


def all_attr_pos() -> None:
    """ajoute les clauses exprimant 'tous les attributs sont à un emplacement'"""
    # ATTENTION : ne pas confondre avec les clauses exprimant 'tous les emplacement ont un attribut'
    for L in things:
        for a in L:
            print(f"E_1_{a} E_2_{a} E_3_{a} E_4_{a} E_5_{a}")


def no_duplicates() -> None:
    """ajoute les clauses exprimant 'aucun attribut n'est dans 2
    emplacements'"""
    for L in things:
        for a in L:
            for i in range(1, 6):
                for j in range(i+1, 6):
                        print(f"-E_{i}_{a} -E_{j}_{a}")


def single_attr_pos() -> None:
    """ajoute les clauses exprimant 'il n'y a pas deux attribut d'une même
    catégorie sur un emplacement'"""
    for i in range(1, 6):
        for L in things:
            for k in range(len(L)):
                for l in range(k):
                    print(f"-E_{i}_{L[k]} -E_{i}_{L[l]}")


#######################################################################
#######################################################################
#######################################################################

###
# indices

# 1. Le musicien a une tortue
print("# indice 1")
same_position("musicien", "tortue")

# 2. Le propriétaire de la maison jaune écoute du jazz.
print("# indice 2")
same_position("jaune", "jazz")

# 3. La personne qui écoute du hard-rock a un chat.
print("# indice 3")
same_position("hardrock", "chat")

# 4. La maison en bois se trouve juste à gauche de la maison blanche.
print("# indice 4")
left_of("bois", "blanche")

# 5. Le chercheur habite dans la maison en briques.
print("# indice 5")
same_position("chercheur", "brique")

# 6. Le footballeur habite juste à coté de l'immeuble.
print("# indice 6")
next_to("footballeur", "immeuble")

# 7. La personne qui écoute de la musique classique est voisine de celle qui boit de la bière.
print("# indice 7")
next_to("classique", "biere")

# 8. La personne qui écoute du hiphop boit du thé.
print("# indice 8")
same_position("hiphop", "the")

# 9. La personne qui habite dans la maison du milieu boit beaucoup de soda.
print("# indice 9")
exact(3, "soda")

# 10. Le footballeur habite dans la première maison.
print("# indice 10")
exact(1, "footballeur")

# 11. La personne qui écoute de la musique classique est voisine de la personne qui a des poissons.
print("# indice 11")
next_to("classique", "poisson")

# 12. Le boulanger écoute de la chanson française.
print("# indice 12")
same_position("boulanger", "chanson")

# 13. La personne qui a un hamster est voisine de celle qui écoute du jazz.
print("# indice 13")
next_to("hamster", "jazz")

# 14. L'architecte boit de l'eau
print("# indice 14")
same_position("architecte", "eau")

# 15. Le propriétaire de la maison en bois aime bien le whisky.
print("# indice 15")
same_position("bois", "whisky")


###
# contraintes logiques
all_attr_pos()
no_duplicates()
single_attr_pos()
