<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\Db_model;
use CodeIgniter\HTTP\ResponseInterface;

class Contact extends BaseController
{
    public function create(): ResponseInterface
    {
        $payload = $this->payload();
        $data    = $this->contactData($payload);
        $errors  = $this->validateContact($data);

        if ($errors !== []) {
            return $this->response->setStatusCode(422)->setJSON([
                'status' => 'error',
                'errors' => $errors,
            ]);
        }

        $model = model(Db_model::class);
        $id    = $model->creerMessage($data);

        if (! $id) {
            return $this->response->setStatusCode(500)->setJSON([
                'status'  => 'error',
                'message' => "Impossible d'enregistrer la demande.",
            ]);
        }

        $created = $model->resumeMessage($id);

        return $this->response->setStatusCode(201)->setJSON([
            'status'  => 'ok',
            'message' => 'Votre message a bien été envoyé.',
            'data'    => [
                'id'          => (int) $created['id'],
                'code_suivi'  => $created['code_suivi'],
                'sujet'       => $created['sujet'],
                'statut'      => $created['statut'],
                'date_envoi'  => $created['date_envoi'],
            ],
        ]);
    }

    public function suivi(string $code): ResponseInterface
    {
        $model = model(Db_model::class);
        $code  = $model->normaliserCode($code);

        if (strlen($code) !== 20) {
            return $this->response->setStatusCode(422)->setJSON([
                'status'  => 'error',
                'message' => 'Le code de suivi doit contenir 20 caractères.',
            ]);
        }

        $demande = $model->suiviParCode($code);

        if (! $demande) {
            return $this->response->setStatusCode(404)->setJSON([
                'status'  => 'error',
                'message' => 'Aucune demande ne correspond à ce code.',
            ]);
        }

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => [
                'code_suivi'   => $demande['code_suivi'],
                'sujet'        => $demande['sujet'],
                'message'      => $demande['message'],
                'statut'       => $demande['statut'],
                'reponse_admin'=> $demande['reponse_admin'],
                'date_reponse' => $demande['date_reponse'],
                'date_envoi'   => $demande['date_envoi'],
            ],
        ]);
    }

    private function payload(): array
    {
        $json = $this->request->getJSON(true);

        return is_array($json) ? $json : $this->request->getPost();
    }

    private function contactData(array $payload): array
    {
        return [
            'nom'       => trim((string) ($payload['nom'] ?? $payload['name'] ?? '')),
            'email'     => trim((string) ($payload['email'] ?? '')),
            'telephone' => $this->nullable($payload['telephone'] ?? $payload['phone'] ?? null),
            'sujet'     => trim((string) ($payload['sujet'] ?? $payload['subject'] ?? '')),
            'message'   => trim((string) ($payload['message'] ?? '')),
        ];
    }

    private function validateContact(array $data): array
    {
        $errors = [];

        if ($data['nom'] === '' || mb_strlen($data['nom']) > 150) {
            $errors['nom'] = 'Indiquez un nom de 1 à 150 caractères.';
        }
        if (! filter_var($data['email'], FILTER_VALIDATE_EMAIL) || mb_strlen($data['email']) > 150) {
            $errors['email'] = 'Indiquez une adresse email valide.';
        }
        if ($data['telephone'] !== null && mb_strlen($data['telephone']) > 50) {
            $errors['telephone'] = 'Le téléphone ne doit pas dépasser 50 caractères.';
        }
        if ($data['sujet'] === '' || mb_strlen($data['sujet']) > 255) {
            $errors['sujet'] = 'Choisissez un sujet.';
        }
        if ($data['message'] === '' || mb_strlen($data['message']) > 5000) {
            $errors['message'] = 'Le message doit contenir entre 1 et 5000 caractères.';
        }

        return $errors;
    }

    private function nullable(mixed $value): ?string
    {
        $value = trim((string) ($value ?? ''));

        return $value === '' ? null : $value;
    }
}
