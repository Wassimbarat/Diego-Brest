<?php

namespace App\Models;

use CodeIgniter\Database\BaseConnection;
use Config\Database;

class Db_model
{
    public const STATUTS = ['nouveau', 'lu', 'traite'];

    protected BaseConnection $db;

    public function __construct(?BaseConnection $db = null)
    {
        $this->db = $db instanceof BaseConnection ? $db : Database::connect();
    }

    public function actualitesPubliees(int $limit = 6): array
    {
        return $this->db->table('actualites')
            ->select('id, titre, slug, resume, image, date_publication')
            ->where('est_publie', 1)
            ->orderBy('date_publication', 'DESC')
            ->orderBy('id', 'DESC')
            ->limit($limit)
            ->get()
            ->getResultArray();
    }

    public function actualiteParSlug(string $slug): ?array
    {
        $actualite = $this->db->table('actualites')
            ->select('id, titre, slug, resume, contenu, image, date_publication')
            ->where('slug', $slug)
            ->where('est_publie', 1)
            ->get()
            ->getRowArray();

        return $actualite ?: null;
    }

    public function creerMessage(array $data): int
    {
        $ok = $this->db->table('messages_contact')->insert($data);

        return $ok ? (int) $this->db->insertID() : 0;
    }

    public function resumeMessage(int $id): ?array
    {
        return $this->db->table('messages_contact')
            ->select('id, code_suivi, sujet, statut, date_envoi')
            ->where('id', $id)
            ->get()
            ->getRowArray() ?: null;
    }

    public function suiviParCode(string $code): ?array
    {
        return $this->db->table('messages_contact')
            ->select('code_suivi, sujet, message, statut, reponse_admin, date_reponse, date_envoi')
            ->where('code_suivi', $this->normaliserCode($code))
            ->get()
            ->getRowArray() ?: null;
    }

    public function normaliserCode(string $code): string
    {
        return preg_replace('/[^A-Z0-9]/', '', strtoupper(trim($code))) ?? '';
    }

    public function listeMessages(int $limit = 50, string $statut = ''): array
    {
        $builder = $this->db->table('messages_contact')
            ->select('id, code_suivi, nom, email, telephone, sujet, message, statut, reponse_admin, date_reponse, date_envoi')
            ->orderBy('date_envoi', 'DESC')
            ->orderBy('id', 'DESC');

        if (in_array($statut, self::STATUTS, true)) {
            $builder->where('statut', $statut);
        }

        return $builder->limit($limit)->get()->getResultArray();
    }

    public function trouverMessage(int $id): ?array
    {
        return $this->db->table('messages_contact')
            ->where('id', $id)
            ->get()
            ->getRowArray() ?: null;
    }

    public function majMessage(int $id, array $data): bool
    {
        return $this->db->table('messages_contact')->where('id', $id)->update($data);
    }

    /**
     * Retourne le compte correspondant à l'email avec un drapeau `mdp_valide`
     * calculé en base via fn_hash_mot_de_passe (hash salé par compte).
     */
    public function verifierConnexion(string $email, string $motDePasse): ?array
    {
        $row = $this->db->query(
            <<<'SQL'
SELECT id,
       email,
       mot_de_passe,
       sel,
       role,
       actif,
       derniere_connexion,
       mot_de_passe = fn_hash_mot_de_passe(sel, ?) AS mdp_valide
FROM comptes
WHERE email = ?
LIMIT 1
SQL,
            [$motDePasse, $email],
        )->getRowArray();

        if (! $row) {
            return null;
        }

        $hashPhpValide = false;

        if (! (int) $row['mdp_valide'] && $this->estHashPhp((string) $row['mot_de_passe'])) {
            $hashPhpValide     = password_verify($motDePasse, (string) $row['mot_de_passe']);
            $row['mdp_valide'] = $hashPhpValide ? 1 : 0;
        }

        // Convertit les anciens formats valides vers le hash sale SQL.
        if ((int) $row['mdp_valide'] && (empty($row['sel']) || $hashPhpValide)) {
            $this->db->table('comptes')
                ->where('id', (int) $row['id'])
                ->update(['mot_de_passe' => $motDePasse]);
        }

        unset($row['mot_de_passe']);
        unset($row['sel']);

        return $row;
    }

    private function estHashPhp(string $valeur): bool
    {
        $info = password_get_info($valeur);

        return ($info['algoName'] ?? 'unknown') !== 'unknown';
    }

    public function majDerniereConnexion(int $compteId): bool
    {
        return $this->db->table('comptes')
            ->where('id', $compteId)
            ->update(['derniere_connexion' => date('Y-m-d H:i:s')]);
    }

    public function compteAvecProfil(int $compteId): ?array
    {
        return $this->db->table('comptes c')
            ->select('c.id, c.email, c.role, c.actif, c.derniere_connexion,
                      p.nom, p.prenom, p.photo, p.fonction, p.ville, p.pays')
            ->join('profils p', 'p.compte_id = c.id', 'left')
            ->where('c.id', $compteId)
            ->get()
            ->getRowArray() ?: null;
    }
}
