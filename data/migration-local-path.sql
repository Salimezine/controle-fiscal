-- CONTROLE FISCAL — chemin reseau local (Z:\... ou \\serveur\partage\...)
-- Migration additive : a executer une seule fois sur la base D1 distante.

ALTER TABLE pieces_justificatives ADD COLUMN local_path TEXT;
ALTER TABLE recues ADD COLUMN local_path TEXT;
