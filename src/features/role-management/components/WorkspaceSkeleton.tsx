import { ui } from "@/shared/config/uiClasses";

/** High-fidelity skeleton mirroring the workspace header + permission matrix. */
export function WorkspaceSkeleton() {
  return (
    <div
      className="flex h-full animate-pulse flex-col gap-4 overflow-hidden"
      aria-hidden
    >
      <div className={ui.compose.card("lg")}>
        <div className="flex flex-col gap-3">
          <div className="h-5 w-1/3 rounded-md bg-muted-foreground/15" />
          <div className="h-3.5 w-1/4 rounded-md bg-muted-foreground/10" />
          <div className="h-3 w-2/3 rounded-md bg-muted-foreground/10" />
          <div className="mt-2 h-1.5 w-full rounded-full bg-muted-foreground/10" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={ui.compose.card("md")}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="h-3.5 w-2/5 rounded-md bg-muted-foreground/15" />
                <div className="h-4 w-10 rounded-full bg-muted-foreground/10" />
              </div>
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-3">
                  <div className="size-4 rounded bg-muted-foreground/10" />
                  <div className="h-3 w-3/5 rounded-md bg-muted-foreground/10" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
