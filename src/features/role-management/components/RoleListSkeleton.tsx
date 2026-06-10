import { ui } from "@/shared/config/uiClasses";

/** Pulse placeholders matching the glass role-card silhouette. */
export function RoleListSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden>
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className={ui.compose.glassSurface("animate-pulse p-4")}
          style={{ animationDelay: `${index * 120}ms` }}
        >
          <div className="flex flex-col gap-2.5">
            <div className="h-3.5 w-2/5 rounded-md bg-muted-foreground/15" />
            <div className="h-4 w-1/3 rounded-md bg-muted-foreground/10" />
            <div className="h-3 w-4/5 rounded-md bg-muted-foreground/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
