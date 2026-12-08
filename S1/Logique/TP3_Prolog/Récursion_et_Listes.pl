
% Question 5
deuxieme(X, [_, X | _]).

% Question 6
appartient(X, [X | _]).
appartient(X, [_ | L]) :- appartient(X, L).


