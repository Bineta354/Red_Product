<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use App\Models\Message;
use App\Models\Form;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        return response()->json([
            'hotels_count' => Hotel::count(),
            'messages_count' => Message::count(),
            'unread_messages_count' => Message::where('read', false)->count(),
            'forms_count' => Form::count(),
            'users_count' => User::count(),
            'recent_hotels' => Hotel::latest()->take(5)->get(),
            'recent_messages' => Message::latest()->take(5)->get()
        ]);
    }
}