"use server";

import { createClient } from "@/lib/utils/supabase/server";

// Simulasi Server Action untuk pengujian UI (Mockup)
export async function verifyVoterPin(pin: string) {
await new Promise((resolve) => setTimeout(resolve, 1500));

if (pin === "123456") {
return { success: true };
}

return {
success: false,
error: "PIN tidak terdaftar atau sudah digunakan. Silakan cek kembali.",
};
}

export async function loginAdmin(formData: FormData) {
const email = formData.get("username") as string;
const password = formData.get("password") as string;

if (!email || !password) {
return {
success: false,
error: "Email dan kata sandi wajib diisi.",
};
}

try {
const supabase = await createClient();

const { data: authData, error: authError } =
  await supabase.auth.signInWithPassword({
    email,
    password,
  });

if (authError || !authData || !authData.user) {
  return {
    success: false,
    error: authError?.message ?? "Kredensial salah atau akun tidak ditemukan.",
  };
}

const userId = authData.user.id;

const { data: adminData, error: adminError } = await supabase
  .from("admins")
  .select("role")
  .eq("id", userId)
  .single();

if (adminError || !adminData) {
  await supabase.auth.signOut();

  return {
    success: false,
    error: "Akses ditolak. Anda bukan administrator resmi.",
  };
}

return {
  success: true,
  role: adminData.role,
};

} catch (err) {
console.error("Kesalahan sistem saat login admin:", err);

return {
  success: false,
  error: "Terjadi kesalahan internal pada server.",
};

}
}    

// ... (biarkan fungsi loginAdmin yang sudah ada di atasnya)
 
export async function logoutAdmin() {
  try {
	const supabase = await createClient();
	// Memerintahkan Supabase untuk menghapus sesi aktif
	await supabase.auth.signOut();
	return { success: true };
  } catch (err) {
	console.error("Kesalahan sistem saat logout:", err);
	return { success: false, error: "Gagal melakukan logout." };
  }
}

