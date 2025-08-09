<?php

namespace App\Http\Controllers;

use App\Models\Estudiante;
use Illuminate\Http\Request;

class EstudianteController extends Controller
{
    public function index()
    {
        return Estudiante::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'id' => 'required|unique:estudiantes',
            'nombre' => 'required',
            'apellido' => 'required',
            'email' => 'required|email'
        ]);

        return Estudiante::create($request->all());
    }

    public function update(Request $request, $id)
    {
        $estudiante = Estudiante::findOrFail($id);

        $request->validate([
            'nombre' => 'required',
            'apellido' => 'required',
            'email' => 'required|email'
        ]);

        $estudiante->update($request->all());

        return $estudiante;
    }

    public function destroy($id)
    {
        $estudiante = Estudiante::findOrFail($id);
        $estudiante->delete();

        return response()->json(['mensaje' => 'Eliminado correctamente']);
    }
}
