<?php

use Illuminate\Support\Facades\Route;

// Route test simple
Route::get('/test', function () {
    return response()->json(['message' => 'API is working!']);
});

// Route dashboard simple
Route::get('/dashboard/stats', function () {
    return response()->json([
        'hotels_count' => 8,
        'messages_count' => 40,
        'status' => 'success'
    ]);
});