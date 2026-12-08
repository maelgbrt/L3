% Dernier/2
dernier(X, [X | []]).
dernier(X,[_ | L]) :- dernier(X,L).