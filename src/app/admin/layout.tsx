import Link from "next/link";
import { signOut } from "@/auth";
import { BrandMark } from "@/components/layout/Navbar";
import styles from "./AdminLayout.module.css";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <BrandMark size={26} />
          <div>
            <div>anuragambuj</div>
            <div className="text-[9px] tracking-[0.14em] text-[#E8603C] uppercase">
              Admin Panel
            </div>
          </div>
        </div>
        <nav className={styles.nav}>
          <Link href="/admin" className={styles.link}>
            Dashboard
          </Link>
          <Link href="/admin/posts" className={styles.link}>
            Posts
          </Link>
          <Link href="/admin/projects" className={styles.link}>
            Projects
          </Link>
          <Link href="/admin/messages" className={styles.link}>
            Messages
          </Link>
        </nav>
        <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
          <Link href="/" className={`${styles.link} block`}>
            View Live Site &#8599;
          </Link>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button type="submit" className={styles.logout}>
              Sign Out
            </button>
          </form>
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
