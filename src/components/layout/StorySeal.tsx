import Image from "next/image";
import Link from "next/link";

import { routes } from "@/content/routes";
import { site } from "@/content/site";
import { isApproved } from "@/content/types";
import styles from "./StorySeal.module.css";

/** Crowned lion. On every page, it opens the About story. */
export function StorySeal() {
  const mark = site.assets.mark;
  if (!isApproved(mark)) return null;

  return (
    <aside className={styles.seal} aria-label="Our story">
      <Link
        href={`${routes.about}#history-heading`}
        className={styles.hit}
        data-enter="settle"
        aria-label="Our story"
      >
        <Image src={mark.src} alt="" width={mark.width} height={mark.height} sizes="140px" />
      </Link>
    </aside>
  );
}
