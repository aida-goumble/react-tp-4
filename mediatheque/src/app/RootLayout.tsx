import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { cn } from "cn";
import { UserMenu, useAuthStore } from "@/features/auth";
import { LoanCount } from "@/features/loans";
import { ThemeToggle } from "@/features/theme";
import { Spinner } from "@/shared/ui/Spinner";

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn("hover:underline", isActive && "font-bold underline");
}

export function RootLayout() {
  const navigation = useNavigation();
  const user = useAuthStore((state) => state.user);

  return (
    <>
      {navigation.state === "loading" && <div className="h-0.5 bg-primary" />}
      <header className="flex flex-wrap items-center gap-4 border-b p-4">
        <Link to="/" className="text-lg font-bold">
          Médiathèque
        </Link>
        <nav className="flex gap-4">
          <NavLink to="/catalogue" className={navLinkClass}>
            Catalogue
          </NavLink>
          {user !== null && (
            <span>
              <NavLink to="/emprunts" className={navLinkClass}>
                Mes emprunts
              </NavLink>{" "}
              <LoanCount userId={user.id} />
            </span>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass}>
              Administration
            </NavLink>
          )}
        </nav>
        <ThemeToggle />
        <UserMenu />
      </header>
      <main className="p-4">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
