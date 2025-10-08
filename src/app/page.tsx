
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">
          RD System v2.0
        </h1>
        <p className="text-xl text-gray-600">
          Sistema de Gestão de Períodos de Reporte
        </p>

        <div className="pt-8">
          <Link href="/periodos">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Acessar Períodos de Reporte
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}