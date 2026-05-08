import {
    MdOutlineEmail,
} from "react-icons/md";
import {
    SiInstagram,
    SiTwitch,
    SiTiktok,
} from "react-icons/si";
import { ReactNode } from "react";

export function getIcon(label: string): ReactNode {
    switch (label) {
        case "E-mail":
            return <MdOutlineEmail className="w-6 h-6" />;
        case "Instagram":
            return <SiInstagram className="w-6 h-6" />;
        case "Twitch":
            return <SiTwitch className="w-6 h-6" />;
        case "TikTok":
            return <SiTiktok className="w-6 h-6" />;
        default:
            return <MdOutlineEmail className="w-6 h-6" />;
    }
}
