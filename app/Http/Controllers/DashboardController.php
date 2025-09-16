<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Hotel;
use App\Models\User;
use App\Models\FormSubmission;
use App\Models\Message;

class DashboardController extends Controller
{
    public function getStats()
    {
        $stats = [
            'hotels' => Hotel::count(),
            'forms' => FormSubmission::count(),
            'messages' => Message::where('read', false)->count(),
            'users' => User::count(),
            'recent_emails' => 25, // À adapter selon votre logique
            'recent_hotels' => Hotel::where('created_at', '>=', now()->subDays(7))->count(),
            'entities' => 2 // À adapter selon votre logique
        ];

        return response()->json($stats);
    }
}