<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\Db_model;
use CodeIgniter\HTTP\ResponseInterface;

class Auth extends BaseController
{
    public function login(): ResponseInterface
    {
        $throttler = service('throttler');
        $bucket    = 'login-' . md5((string) $this->request->getIPAddress());

        if ($throttler->check($bucket, 8, MINUTE) === false) {
            return $this->response->setStatusCode(429)->setJSON([
                'status'  => 'error',
                'message' => 'Trop de tentatives. Réessayez dans une minute.',
            ]);
        }

        $payload = $this->payload();
        $email   = trim((string) ($payload['email'] ?? ''));
        $mdp     = (string) ($payload['mot_de_passe'] ?? $payload['password'] ?? '');
        $errors  = $this->validateLogin($email, $mdp);

        if ($errors !== []) {
            return $this->response->setStatusCode(422)->setJSON([
                'status' => 'error',
                'errors' => $errors,
            ]);
        }

        $model  = model(Db_model::class);
        $compte = $model->verifierConnexion($email, $mdp);

        if (! $compte || ! (int) $compte['mdp_valide']) {
            return $this->response->setStatusCode(401)->setJSON([
                'status'  => 'error',
                'message' => 'Email ou mot de passe incorrect.',
            ]);
        }

        if (! (int) $compte['actif']) {
            return $this->response->setStatusCode(403)->setJSON([
                'status'  => 'error',
                'message' => "Ce compte est désactivé. Contactez l'association.",
            ]);
        }

        $session = session();
        $session->regenerate(true);
        $session->set([
            'compte_id' => (int) $compte['id'],
            'role'      => $compte['role'],
        ]);

        $model->majDerniereConnexion((int) $compte['id']);
        $membre = $model->compteAvecProfil((int) $compte['id']);

        return $this->response->setJSON([
            'status'  => 'ok',
            'message' => 'Connexion réussie.',
            'data'    => $this->membrePublic($membre, $compte['derniere_connexion']),
        ]);
    }

    public function me(): ResponseInterface
    {
        $compteId = (int) (session()->get('compte_id') ?? 0);

        if ($compteId <= 0) {
            return $this->response->setStatusCode(401)->setJSON([
                'status'  => 'error',
                'message' => 'Non authentifié.',
            ]);
        }

        $membre = model(Db_model::class)->compteAvecProfil($compteId);

        if (! $membre || ! (int) $membre['actif']) {
            session()->destroy();

            return $this->response->setStatusCode(401)->setJSON([
                'status'  => 'error',
                'message' => 'Session expirée.',
            ]);
        }

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => $this->membrePublic($membre, $membre['derniere_connexion']),
        ]);
    }

    public function logout(): ResponseInterface
    {
        session()->destroy();

        return $this->response->setJSON([
            'status'  => 'ok',
            'message' => 'Déconnexion réussie.',
        ]);
    }

    private function payload(): array
    {
        $json = $this->request->getJSON(true);

        return is_array($json) ? $json : $this->request->getPost();
    }

    private function validateLogin(string $email, string $mdp): array
    {
        $errors = [];

        if ($email === '') {
            $errors['email'] = 'Indiquez votre adresse email.';
        } elseif (! filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
            $errors['email'] = 'Indiquez une adresse email valide.';
        }

        if ($mdp === '') {
            $errors['mot_de_passe'] = 'Indiquez votre mot de passe.';
        } elseif (mb_strlen($mdp) > 255) {
            $errors['mot_de_passe'] = 'Le mot de passe est trop long.';
        }

        return $errors;
    }

    private function membrePublic(?array $membre, ?string $derniereConnexion): array
    {
        return [
            'id'                  => (int) ($membre['id'] ?? 0),
            'email'               => $membre['email'] ?? '',
            'role'                => $membre['role'] ?? 'membre',
            'nom'                 => $membre['nom'] ?? null,
            'prenom'              => $membre['prenom'] ?? null,
            'photo'               => $membre['photo'] ?? null,
            'fonction'            => $membre['fonction'] ?? null,
            'ville'               => $membre['ville'] ?? null,
            'pays'                => $membre['pays'] ?? null,
            'derniere_connexion'  => $derniereConnexion,
        ];
    }
}
