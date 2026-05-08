import Image from "next/image";
import Card from "@/components/Card";
import { socialLinks } from "@/lib/links";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center p-4 bg-linear-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="w-full max-w-md">
        {/* Header/Profile Section */}
        <div className="text-center mb-8">
          {/* Avatar */}
          <div className="mb-4 flex justify-center">
            <Image
              src="/image.png"
              alt="Avatar"
              width={96}
              height={96}
              className="w-24 h-24 rounded-full shadow-lg object-cover"
              priority
            />
          </div>

          {/* Name */}
          <h1 className="text-3xl font-bold text-white mb-2">xóvem confuso</h1>

          {/* Bio */}
          <p className="text-gray-400 text-sm">
            Confira todos meus links e redes sociais
          </p>
        </div>

        {/* Social Links */}
        <div className="space-y-3">
          {socialLinks.map((link) => (
            <Card key={link.label} link={link} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-xs">
          <p>© 2026 - Todos os direitos reservados</p>
        </div>
      </div>
    </main>
  );
}
