import { NextResponse } from 'next/server';

// Kita buat interface untuk body request agar tidak error TypeScript
interface RequestBody {
  name: string;
  email: string;
  password: string;
}

export async function POST(req: Request) {
  try {
    // 1. Ambil data dari form register (Frontend)
    const { name, email, password }: RequestBody = await req.json();

    // 2. Tembak ke Backend Golang
    const response = await fetch('http://backend:8081/api/register', {
      // <--- Pakai kutipan langsung
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    // 3. Ambil respon dari Golang
    const result = await response.json();

    // 4. Kalau Golang bilang sukses (201 Created)
    if (response.ok) {
      return NextResponse.json({ message: 'User created successfully' }, { status: 201 });
    }

    // 5. Kalau Golang ngirim error (misal: email sudah terdaftar)
    return NextResponse.json({ message: result.message || 'Registration failed' }, { status: response.status });
  } catch (error: any) {
    // Log ini akan muncul di 'docker logs -f bookstore_ui' kalau fetch gagal
    console.error('REGISTER_ROUTE_ERROR:', error);

    return NextResponse.json({ message: 'Internal Server Error: Gagal konek ke Backend' }, { status: 500 });
  }
}
