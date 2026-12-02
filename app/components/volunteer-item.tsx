import Image from "next/image";
import type { FC } from "react";

interface VolunteeringItemProps {
  volunteer: {
    organization: string;
    logo?: string;
    role: string;
    period: string;
    location: string;
    responsibilities: string[];
  };
}

const VolunteeringItem: FC<VolunteeringItemProps> = ({ volunteer }) => {
  return (
    <div className="not-prose border-b border-neutral-200 py-6 first-of-type:pt-0 last-of-type:border-b-0 dark:border-neutral-800">
      <h3 className="mb-2 flex items-center text-lg font-medium tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
        {volunteer.logo && (
          <Image
            src={volunteer.logo}
            alt={volunteer.organization}
            width={20}
            height={20}
            className="mr-4"
          />
        )}
        <span className={volunteer.logo ? "ml-2" : ""}>
          {volunteer.organization}
        </span>
      </h3>
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
        {volunteer.role} · {volunteer.period} · {volunteer.location}
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-neutral-400">
        {volunteer.responsibilities.map((responsibility, rIndex) => (
          <li
            key={rIndex}
            className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
          >
            {responsibility}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VolunteeringItem;
