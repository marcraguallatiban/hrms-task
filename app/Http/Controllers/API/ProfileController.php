<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    public function show($id)
    {
        $user = User::with('tasks')->findOrFail($id);
        return response()->json([
            'user' => $user,
            'avatar' => $user->avatar_url
        ]);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'password' => 'sometimes|string|min:8|confirmed',
            'profile_photo' => 'sometimes|image|max:2048',
            'avatar' => 'sometimes|image|max:2048' // Also accept 'avatar' field
        ]);

        if ($request->has('name')) {
            $user->name = $request->name;
        }

        if ($request->has('email')) {
            $user->email = $request->email;
        }

        if ($request->has('password')) {
            $user->password = Hash::make($request->password);
        }

        // Handle avatar upload - check for both 'profile_photo' and 'avatar' fields
        if ($request->hasFile('profile_photo')) {
            $user->clearMediaCollection('avatar');
            $user->addMediaFromRequest('profile_photo')->toMediaCollection('avatar');
        } elseif ($request->hasFile('avatar')) {
            $user->clearMediaCollection('avatar');
            $user->addMediaFromRequest('avatar')->toMediaCollection('avatar');
        }

        $user->save();

        return response()->json([
            'user' => $user,
            'avatar' => $user->avatar_url
        ]);
    }
}