"use client";

import { Button } from "@/components/Button";
import { Avatar } from "@/components/Avatar";
import Link from "next/link";

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subject: string;
  years: number;
  email: string;
  phone: string;
  image?: string;
}

export function FacultyCard({ member }: { member: FacultyMember }) {
  return (
    <article className="glass-panel p-5 rounded-xl border border-bridgewater/15 dark:border-mist/10 hover:border-bridgewater/40 dark:hover:border-mist/20 transition-colors duration-200 group">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="relative w-20 h-20 mx-auto overflow-hidden rounded-full border-2 border-marigold/20 group-hover:border-marigold/40 transition-colors">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <Avatar name={member.name} size="lg" />
          )}
        </div>

        <h3 className="font-display font-semibold text-lg text-ink dark:text-mist group-hover:text-marigold transition-colors">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-bridgewater dark:text-bridgewaterDark">
          {member.role}
        </p>
        <p className="text-xs text-ink/50 dark:text-mist/50 leading-relaxed max-w-xs">
          {member.subject} · {member.years} years experience
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-2 w-full">
          <Link
            href={`mailto:${member.email}`}
            className="flex items-center justify-center gap-1 px-3 py-2 rounded-md bg-marigold text-ink text-xs font-medium hover:bg-marigold/90 transition-colors"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4h16.014a2 2 0 011.997 2.117l0.116 1.784a2 2 0 01-0.376 1.815l-0.116 1.784a2 2 0 01-1.997 1.815H4.003a2 2 0 01-1.997-1.815L2.01 8.815a2 2 0 010.376-1.815L2.418 6.117A2 2 0 014.435 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2z"
              />
            </svg>
            Email
          </Link>

          <Link
            href={`tel:${member.phone.replace(/\D/g, "")}`}
            className="flex items-center justify-center gap-1 px-3 py-2 rounded-md border border-bridgewater/40 dark:border-bridgewaterDark/40 text-bridgewater dark:text-bridgewaterDark text-xs font-medium hover:bg-bridgewater/5 dark:hover:bg-mist/10 transition-colors"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 011.684.808l.862 1.29a2 2 0 010.493 2.153l-1.218 2.435a1 1 0 01-1.569 1.062l-1.425-.712a2 2 0 01-1.617-1.617l-.712-1.425a1 1 0 011.062-1.569l2.435-1.218a2 2 0 012.153.493l1.29.862c.503.336.787.946.808 1.684A2 2 0 0118.72 15h3.28a2 2 0 012 2v3.28a2 2 0 01-2 2h-3.28a1 1 0 01-.808-1.684l-.862-1.29a2 2 0 01-0.493-2.153l1.218-2.435a1 1 0 011.569-1.062l1.425.712a2 2 0 011.617 1.617l.712 1.425a1 1 0 01-1.062 1.569l-2.435 1.218a2 2 0 01-2.153-.493l-1.29-.862c-.336-.503-.946-.787-1.684-.808A2 2 0 0118 18.72v-3.28a2 2 0 00-2-2h-3.28a1 1 0 00-1.684.808l-.862 1.29a2 2 0 000.493 2.153l-1.218 2.435a1 1 0 00-1.569 1.062l-1.425-.712a2 2 0 00-1.617-1.617l-.712-1.425a1 1 0 00-1.062-1.569l-2.435-1.218a2 2 0 00-2.153-.493l-1.29-.862c-.503-.336-.787-.946-.808-1.684A2 2 0 007.72 5h-3.28a2 2 0 00-2-2V5z"
              />
            </svg>
            Call
          </Link>
        </div>
      </div>
    </article>
  );
}
