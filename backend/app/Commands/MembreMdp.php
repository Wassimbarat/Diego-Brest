<?php

namespace App\Commands;

use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;
use Config\Database;

/**
 * Definit le mot de passe d'un compte membre.
 * Le trigger SQL genere le sel et le hash avant l'enregistrement.
 *
 * Usage : php spark membre:mdp email@exemple.fr NouveauMotDePasse
 */
class MembreMdp extends BaseCommand
{
    protected $group       = 'Diego Brest';
    protected $name        = 'membre:mdp';
    protected $description = "Definit le mot de passe d'un compte membre (hash sale SQL).";
    protected $usage       = 'membre:mdp <email> [motdepasse]';
    protected $arguments   = [
        'email'      => 'Email du compte à modifier',
        'motdepasse' => 'Nouveau mot de passe en clair (demandé si absent)',
    ];

    public function run(array $params)
    {
        $email = trim((string) ($params[0] ?? CLI::prompt('Email du compte')));
        $mdp   = (string) ($params[1] ?? CLI::prompt('Nouveau mot de passe', null, 'required'));

        if ($email === '' || $mdp === '') {
            CLI::error('Email et mot de passe sont requis.');

            return;
        }

        $db     = Database::connect();
        $compte = $db->table('comptes')
            ->select('id')
            ->where('email', $email)
            ->get()
            ->getRowArray();

        if (! $compte) {
            CLI::error("Aucun compte trouvé pour {$email}.");

            return;
        }

        $db->table('comptes')
            ->where('id', (int) $compte['id'])
            ->update(['mot_de_passe' => $mdp]);

        CLI::write("Mot de passe mis à jour pour {$email}.", 'green');
    }
}
