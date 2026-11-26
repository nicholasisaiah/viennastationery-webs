"use client";
import React from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAuthorAvatar } from "@/data/articles";

interface AuthorBoxProps {
  name?: string;
  role?: string;
  avatar?: string;
  bio?: string;
}

export function AuthorBox({
  name = "Carmen Jessalyn Tjong Malik",
  role,
  avatar,
  bio,
}: AuthorBoxProps) {
  const { t } = useLanguage();
  const displayBio = bio ?? t("article.authorBio");
  const resolvedAvatar = getAuthorAvatar(name, avatar);
  return (
    <div className="bg-vienna-lavender-light/60 border border-vienna-lavender rounded-2xl md:rounded-3xl p-6 sm:p-8 my-10 shadow-soft flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
      {/* Avatar */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-soft flex-shrink-0">
        <Image
          src={resolvedAvatar}
          alt={name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      {/* Info */}
      <div className="space-y-2 flex-1">
        <div className="space-y-0.5">
          <h3 className="font-fredoka font-bold text-vienna-text-heading text-xl sm:text-2xl">
            {name}
          </h3>
          {role && (
            <p className="font-outfit font-bold text-vienna-rose text-[11px] uppercase tracking-widest">
              {role}
            </p>
          )}
        </div>
        <p className="font-nunito text-vienna-text-muted text-xs sm:text-sm leading-relaxed">
          {displayBio}
        </p>
      </div>
    </div>
  );
}
