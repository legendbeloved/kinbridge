import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 dark:border-mist/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <p className="font-display text-lg mb-1">kinbridge</p>
          <p className="text-ink/60 dark:text-mist/60 max-w-xs">Kin, kept in the loop.</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-1">School</span>
          <Link href="/about" className="text-ink/60 dark:text-mist/60 hover:text-marigold">About</Link>
          <Link href="/academics" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Academics</Link>
          <Link href="/faculty" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Faculty</Link>
          <Link href="/events" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Events &amp; gallery</Link>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-1">For families</span>
          <Link href="/admissions" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Admissions</Link>
          <Link href="/fees" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Pay fees</Link>
          <Link href="/results" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Check result</Link>
          <Link href="/notices" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Notices</Link>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-1">Trust</span>
          <Link href="/verify" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Verify a document</Link>
          <Link href="/contact" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Contact</Link>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-medium mb-1">For schools</span>
          <Link href="/get-started" className="text-ink/60 dark:text-mist/60 hover:text-marigold">Bring Kinbridge to your school</Link>
        </div>
        <p className="text-ink/40 dark:text-mist/40 col-span-1 sm:col-span-2 lg:col-span-5 pt-8 border-t border-ink/10 dark:border-mist/10 mt-4">A Legendbeloved product</p>
      </div>
    </footer>
  );
}
