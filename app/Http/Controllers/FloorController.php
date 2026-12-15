<?php

namespace App\Http\Controllers;

use App\Models\Floor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FloorController extends Controller
{
    public function index()
    {
        return response()->json(Floor::all(), 200);
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();

            $request->merge(['created_by' => auth()->id()]);
            $temp = Floor::create($request->post());

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Image  temp created successfully',
                'data'    => $temp,
            ], 201);

        } catch (\Throwable $th) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to create Image  temp',
                'error'   => $th->getMessage(),
            ], 500);
        }
    }

    public function show($id)
    {
        try {
            $temp = Floor::firstOrCreate(
                [
                    'story_id' => $id,
                    'created_by' => auth()->id(),
                ]
            );

            return response()->json($temp, 200);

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

            $temp = Floor::findOrFail($id);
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

            $temp = Floor::findOrFail($id);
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
