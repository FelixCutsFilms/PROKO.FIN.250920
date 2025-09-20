import { Coffee } from 'lucide-react';
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <div className="mt-8 pt-4 border-t border-gray-200">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">Keep me alive!</span>
        <Button
          variant="outline"
          onClick={() => window.open('https://buymeacoffee.com/timedoser', '_blank')}
          className="flex items-center gap-2"
        >
          <Coffee className="h-4 w-4" />
          Buy me a Coffee
        </Button>
      </div>
    </div>
  );
}