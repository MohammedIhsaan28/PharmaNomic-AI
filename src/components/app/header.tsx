import { PharmaNomicLogo } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <PharmaNomicLogo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          PharmaNomic AI
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <p className="hidden text-sm text-muted-foreground sm:block">AI-powered pharmaceutical insights</p>
        <Avatar className="h-9 w-9">
            <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" data-ai-hint="person face" />
            <AvatarFallback>PA</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
