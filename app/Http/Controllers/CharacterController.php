<?php

namespace App\Http\Controllers;

use App\Models\Character;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class CharacterController extends Controller
{
    public function index()
    {
        return response()->json(Character::all(), 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'stats' => 'nullable|json',
            'new_images' => 'nullable|array',
            'new_images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        $uploadedImages = [];

        try {
            $images = [];

            if ($request->hasFile('new_images')) {
                foreach ($request->file('new_images') as $image) {
                    $path = $image->store('characters', 'public');

                    $images[] = $path;
                    $uploadedImages[] = $path;
                }
            }
            
            $character = DB::transaction(function () use ($validated, $images) {
                return Character::create([
                    'name' => $validated['name'],
                    'description' => $validated['description'] ?? null,
                    'stats' => json_decode($validated['stats'] ?? '{}', true),
                    'images' => $images,
                ]);
            });

            return response()->json([
                'success' => true,
                'message' => 'Character created successfully.',
                'data' => $character,
            ], 201);

        } catch (\Throwable $th) {
            foreach ($uploadedImages as $path) {
                Storage::disk('public')->delete($path);
            }

            report($th);

            return response()->json([
                'success' => false,
                'message' => 'Failed to create character.',
            ], 500);
        }
    }

    public function show($id)
    {
        $character = Character::findOrFail($id);

        return response()->json($character, 200);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'stats' => 'nullable|json',
            'images' => 'nullable|array',
            'images.*' => 'string',
            'new_images' => 'nullable|array',
            'new_images.*' => 'image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        $uploadedImages = [];

        try {
            $character = Character::findOrFail($id);

            $oldImages = $character->images ?? [];

            // Keep only existing images submitted by Vue.
            $keptImages = $validated['images'] ?? [];

            // Prevent users from retaining arbitrary paths.
            $keptImages = array_values(array_intersect(
                $oldImages,
                $keptImages
            ));

            // Upload new images.
            if ($request->hasFile('new_images')) {
                foreach ($request->file('new_images') as $image) {
                    $path = $image->store('characters', 'public');

                    $keptImages[] = $path;
                    $uploadedImages[] = $path;
                }
            }

            DB::transaction(function () use (
                $character,
                $validated,
                $keptImages
            ) {
                $character->update([
                    'name' => $validated['name'],
                    'description' => $validated['description'] ?? null,
                    'stats' => json_decode($validated['stats'] ?? '{}', true),
                    'images' => $keptImages,
                ]);
            });

            // Delete images removed by the user.
            $removedImages = array_diff($oldImages, $keptImages);

            foreach ($removedImages as $path) {
                Storage::disk('public')->delete($path);
            }

            return response()->json([
                'success' => true,
                'message' => 'Character updated successfully.',
                'data' => $character->fresh(),
            ], 200);

        } catch (\Throwable $th) {
            foreach ($uploadedImages as $path) {
                Storage::disk('public')->delete($path);
            }

            report($th);

            return response()->json([
                'success' => false,
                'message' => 'Failed to update character.',
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $character = Character::findOrFail($id);

            DB::transaction(function () use ($character) {
                $character->delete();
            });

            foreach ($character->images ?? [] as $path) {
                Storage::disk('public')->delete($path);
            }

            return response()->json([
                'success' => true,
                'message' => 'Character deleted successfully.',
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'success' => false,
                'message' => 'Failed to delete character.',
            ], 500);
        }
    }
}
