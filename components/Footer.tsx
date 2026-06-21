import { config } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 bg-gray-950 text-gray-500 text-center border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-sm">
          &copy; {year} {config.personal.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
