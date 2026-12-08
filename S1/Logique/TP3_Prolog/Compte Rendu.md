# TP 3 Initialisation Prolog


Question 1 

3.
```
?- chien(socrate). 
False

?- chien(toto).
False

?- souris(milou).
ERROR: Unknown procedure: souris/1 (DWIM could not correct goal)
```

4.
```
?- mortel(X).
X = socrate ;
X = louis_XIV.

?- mortel(Une_autre_variable).
Une_autre_variable = socrate ;
Une_autre_variable = louis_XIV.

```


Question 2 
```
?- X = pere(theophile,louise).
X = pere(theophile, louise).

?- pere(theophile,louise) = X.
X = pere(theophile, louise).
```


Question 4

```
?- fratrie(edith,X).
false.

?- fratrie(edith, edith).
false.

?- fratrie(X, edith).
false.

?- fratrie(edith,X).
false.
```

On voit que toutes les solutions sont fausses.
L'ordre a une importance, ici, sur nouvelle version, X et Y sont instancié.

```
fratrie(X, Y) :-
    pere(P, X),
    pere(P, Y),
    X \= Y.
```


Question 5 
```
?- deuxieme(X,[17,-1,42])
|    .
X = -1.
```

Question 6
```
?- appartient(5,[2,6,8]).
false.

?- appartient(6,[2,6,8]).
true .
```

