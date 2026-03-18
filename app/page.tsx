export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground font-sans">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao Financinho</h1>
        <p className="text-lg">
          Gerencie suas finanças de forma simples e eficiente.
        </p>
        <a
          href="/auth"
          className="mt-6 inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
        >
          Entrar
        </a>
      </div>
    </div>
  );
}
