import Image from "next/image";
import type { FC } from "react";

interface EducationItemProps {
  edu: {
    institution: string;
    logo?: string;
    degree: string;
    period: string;
    location: string;
  };
}

const EducationItem: FC<EducationItemProps> = ({ edu }) => {
  return (
    <div className="not-prose border-b border-neutral-200 py-6 first-of-type:pt-0 last-of-type:border-b-0 dark:border-neutral-800">
      <h3 className="mb-2 flex items-center text-lg font-medium tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
        {edu.logo && (
          <Image
            src={edu.logo}
            alt={edu.institution}
            width={20}
            height={20}
            className="mr-4"
          />
        )}
        <span className={edu.logo ? "ml-2" : ""}>{edu.institution}</span>
      </h3>
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {edu.degree}
      </p>
      <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
        {edu.period} · {edu.location}
      </p>
    </div>
  );
};

export default EducationItem;
