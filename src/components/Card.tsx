import Link from "next/link";
import { SocialLink } from "@/lib/links";
import { getIcon } from "@/lib/icons";

export default function Card({ link }: { link: SocialLink }) {
    return (
        <Link
            href={link.url}
            target={link.url.startsWith("mailto:") ? undefined : "_blank"}
            className="w-full p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-between group"
        >
            <div className="flex items-center gap-3">
                <div className="text-white">
                    {getIcon(link.label)}
                </div>
                <span className="text-white font-semibold text-lg">{link.label}</span>
            </div>
            <span className="text-white text-xl group-hover:translate-x-1 transition-transform">
                →
            </span>
        </Link>
    );
}
