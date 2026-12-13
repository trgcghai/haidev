import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

const BackButton = ({ label, url }: { label: string; url: string }) => {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <Button
        className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-foreground hover:no-underline text-sm"
        variant="link"
        size="sm"
        nativeButton={false}
        render={
          <Link href={url}>
            <ArrowLeftIcon />
            {label}
          </Link>
        }
      />
    </div>
  );
};

export default BackButton;
