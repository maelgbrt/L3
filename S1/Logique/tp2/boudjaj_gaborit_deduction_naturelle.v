(****
 ** INFO501 : logique et informatique
 ** TP2
 ** BOUDJAJ Hania
 ** GABORIT Maël
 ** L3 Info GRP 3
 ** 26-11-26
 ****)


(* pour avoir le raisonnement par l'absurde
   (à n'utiliser que lorsque c'est vraiment nécessaire) *)
Require Import Classical_Prop.


Section question2.
  Variable P Q : Prop.

  Theorem et_1 : (P /\ Q) -> P.
  Proof.
  intro h1.  
  destruct h1.
  assumption.
  Qed.


  Theorem et_2 : (P /\ Q) -> Q.
  Proof.
  intro h1.  
  destruct h1.
  assumption.
  Qed.

End question2.

Section question3.
  Variable P Q R : Prop.

  Theorem et_com : P /\ Q   ->   Q /\ P.
  Proof.
  intro h1.
  destruct h1.
  split.
  assumption.
  assumption.
  Qed.

  Theorem ou_com : P \/ Q   <->   Q \/ P.
  Proof.
  
  (*1er etape : ->*)
  split.
  intro h1.
  destruct h1.
  right.
  assumption .
  left.
  assumption.
  
  (*2eme etape : <- *)
  intro h2.
  destruct h2.
  right.
  assumption .
  left.
  assumption.
  Qed. 


  Theorem contraposition : (P -> Q) -> (~Q -> ~P).
Proof.
  intro h1.
  intro h2.
  intro h3.          
  apply h2.          
  apply h1.         
  assumption.
Qed.

  Theorem distribution : (P \/ (Q /\ R))  ->  (P \/ Q) /\ (P \/ R).
Proof.
  intro.
  destruct H.
  - split.
  + left.
  assumption.
  + left.
  assumption.
  - destruct H.
  split.
  + right.
  assumption.
  + right.
  assumption.
  Qed.
End question3.


Section question4.
  (* première loi de de Morgan :  ¬(P ∨ Q) ⇔ ¬P ∧ ¬Q *)
  Variable P Q : Prop.
  Theorem deMorgan : ~(P \/ Q) <-> (~P /\ ~Q).
Proof.
  split .
  - intro etape1.
  split .
  + intro etape11.
  apply etape1.
  left .
  assumption .

  + intro etape12.
  apply etape1.
  right.
  assumption .

  - intro etape2.
  intro etape21.
  destruct etape21.
  destruct etape2.
  + apply H0.
  assumption.
  + destruct etape2.
  apply H1.
  assumption .
  Qed.

   
End question4.

Section question5.
  (* BONUS *)
  (* deuxième loi de de Morgan :  P ∨ Q ⇔ ¬(¬P ∧ ¬Q) *)
  (* ... *)

  (* BONUS *)
  (* tiers exclu  ¬P ∨ P *)
  (* ... *)
End question5.


Section question6.
  Variable X : Set.
  Variable P Q : X -> Prop.

  Theorem pourtout_et : (forall x:X, (P x /\ Q x)) <-> (forall x : X, P x) /\ (forall x : X, Q x).
  Proof.
  split.
  - intro.
  split.
  + intro x.
  apply H.
  + intro x.
  apply H.
  - split.
  + apply H.
  + apply H.
  Qed.


  Theorem existe_ou : (exists x:X, (P x \/ Q x)) <-> (exists x:X, P x) \/ (exists x:X, Q x).
  Proof.
  split.
  - intro.
  destruct H.
  destruct H.
  Admitted. 

End question6.


Section question7.
  (* troisième loi de de Morgan :  ¬(∃ x:X, P(x)) ⇔ ∀ x:X, ¬ P(x) *)
  (* ... *)

End question7.


Section question8.
  (* BONUS *)
  (* quatrième loi de de Morgan :  (∃ x:X, P(x)) ⇔ ¬(∀ x:X, ¬P(x)) *)
  (* ... *)

End question8.
