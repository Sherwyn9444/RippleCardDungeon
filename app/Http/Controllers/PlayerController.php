<?php

namespace App\Http\Controllers;

use App\Models\Player;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlayerController extends Controller
{
    public function index()
    {
        return response()->json(Player::all(), 200);
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();

            $userId = auth()->id();

            $data = $request->except(['user_id', 'created_by']);
            $data['created_by'] = $userId;

            $temp = Player::updateOrCreate(
                ['user_id' => $userId],
                $data
            );

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => $temp->wasRecentlyCreated
                    ? 'Image temp created successfully'
                    : 'Image temp updated successfully',
                'data' => $temp,
            ], $temp->wasRecentlyCreated ? 201 : 200);

        } catch (\Throwable $th) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to save Image temp',
                'error' => $th->getMessage(),
            ], 500);
        }
    }

    public function show($id)
    {
        try {
            $temp = Player::where('user_id', $id)->first();
            return $temp;

        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                'success' => false,
                'message' => 'Image  temp not found',
            ], 404);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();

            $temp = Player::findOrFail($id);
            $temp->update($request->post());

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Image  temp updated successfully',
                'data'    => $temp,
            ], 200);

        } catch (\Throwable $th) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to update Image  temp',
                'error'   => $th->getMessage(),
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();

            $temp = Player::findOrFail($id);
            $temp->delete();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Image  temp deleted successfully',
            ], 200);

        } catch (\Throwable $th) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to delete Image  temp',
                'error'   => $th->getMessage(),
            ], 500);
        }
    }
}
