import AuthTabs from "@/components/auth/AuthTabs";

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5FAFF]">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-center text-[#1F2937] mb-6">
          Bem-vindo ao <span className="text-[#3AB0FF]">Financinho</span>
        </h1>
        <AuthTabs />
      </div>
    </div>
  );
}
