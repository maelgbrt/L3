% Dernier/2
dernier(X, [X | []]).
dernier(X,[_ | L]) :- dernier(X,L).

% voisin/3



voisin(X,Y,[X,Y |L]).
voisin(X,Y,[Y,X |L]).
voisin(X,Y,[_|L]) :- voisin(X,Y,L).


appartient(X, [X | _]).
appartient(X, [_ | L]) :- appartient(X, L).

%devant\3

devant(X,Y,[X | L2]) :- appartient(Y,L2).
devant(X,Y,[_ | L]) :- devant(X,Y,L).




appartient1(A, [A|_]).
appartient1(A, [_|L]) :- appartient1(A, L).

appartient2(A, [_|L]) :- appartient2(A, L).
appartient2(A, [A|_]).

appartient3(A, [A|_]) :- !.
appartient3(A, [_|L]) :- appartient3(A, L).

appartient4(A, [_|L]) :- appartient4(A, L).
appartient4(A, [A|_]) :- !.
