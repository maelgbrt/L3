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


Question 8 
```
?- appartient1(2, [1,2,3]).
true .

?- appartient1(X, [1,2,3]).
X = 1 ;
X = 2 ;
X = 3 ;
false.

?- appartient1(2,L).
L = [2|_] ;
L = [_, 2|_] ;
L = [_, _, 2|_] ;
L = [_, _, _, 2|_] ;
L = [_, _, _, _, 2|_] ;
L = [_, _, _, _, _, 2|_] ;
L = [_, _, _, _, _, _, 2|_] ;
L = [_, _, _, _, _, _, _, 2|_] ;
L = [_, _, _, _, _, _, _, _, 2|...] ;
L = [_, _, _, _, _, _, _, _, _|...] .

?- appartient1(X,[Y,Z]).
X = Y ;
X = Z ;
false.
```
```
appartient2(2, [1,2,3]).
true .

?- appartient2(X, [1,2,3]).
X = 3 .

?- appartient2(X, [1,2,3]).
X = 3 ;
X = 2 ;
X = 1.

?- appartient2(2,L).
ERROR: Stack limit (1.0Gb) exceeded
ERROR:   Stack sizes: local: 0.8Gb, global: 0.1Gb, trail: 41.8Mb
ERROR:   Stack depth: 5,475,557, last-call: 0%, Choice points: 5,475,550
ERROR:   Possible non-terminating recursion:
ERROR:     [5,475,557] user:appartient2(2, _32892450)
ERROR:     [5,475,556] user:appartient2(2, [length:1|_32892476])
   Exception: (5,475,556) appartient2(2, _32892376) ? creep
   Exception: (5,475,555) appartient2(2, _32892370) ? Unknown option (h for help)
   Exception: (5,475,555) appartient2(2, _32892370) ? creep
   Exception: (5,475,554) appartient2(2, _32892364) ? 
Action (h for help) ? 


?- appartient2(X,[Y,Z]).
X = Z ;
X = Y.
```


```
?- appartient3(2, [1,2,3]).
true.

?- appartient3(X, [1,2,3]).
X = 1.

?- appartient3(X,[Y,Z]).
X = Y.

?- appartient3(2,L).
L = [2|_].
```

```
Your code
```