<?php

namespace App\Controllers\Api\Admin;

use App\Controllers\BaseController;
use App\Models\Db_model;
use CodeIgniter\HTTP\ResponseInterface;

class ContactMessages extends BaseController
{
    public function index(): ResponseInterface
    {
        $limit = (int) ($this->request->getGet('limit') ?? 50);
        $limit = max(1, min($limit, 100));
        $statut = (string) ($this->request->getGet('statut') ?? '');

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => model(Db_model::class)->listeMessages($limit, $statut),
        ]);
    }

    public function show(int $id): ResponseInterface
    {
        $message = model(Db_model::class)->trouverMessage($id);

        if (! $message) {
            return $this->response->setStatusCode(404)->setJSON([
                'status'  => 'error',
                'message' => 'Demande introuvable.',
            ]);
        }

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => $message,
        ]);
    }

    public function update(int $id): ResponseInterface
    {
        $model = model(Db_model::class);

        if (! $model->trouverMessage($id)) {
            return $this->response->setStatusCode(404)->setJSON([
                'status'  => 'error',
                'message' => 'Demande introuvable.',
            ]);
        }

        $payload = $this->payload();
        $statut = (string) ($payload['statut'] ?? '');
        $reponse = trim((string) ($payload['reponse_admin'] ?? $payload['reponse'] ?? ''));
        $data = [];

        if ($statut !== '') {
            if (! in_array($statut, Db_model::STATUTS, true)) {
                return $this->response->setStatusCode(422)->setJSON([
                    'status'  => 'error',
                    'message' => 'Statut invalide.',
                ]);
            }
            $data['statut'] = $statut;
        }

        if ($reponse !== '') {
            $data['reponse_admin'] = $reponse;
            $data['date_reponse']  = date('Y-m-d H:i:s');
            $data['statut']        = 'traite';
        }

        if ($data === []) {
            return $this->response->setStatusCode(422)->setJSON([
                'status'  => 'error',
                'message' => 'Aucune modification fournie.',
            ]);
        }

        $model->majMessage($id, $data);

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => $model->trouverMessage($id),
        ]);
    }

    private function payload(): array
    {
        $json = $this->request->getJSON(true);

        if (is_array($json)) {
            return $json;
        }

        $raw = $this->request->getRawInput();

        return $raw !== [] ? $raw : $this->request->getPost();
    }
}
