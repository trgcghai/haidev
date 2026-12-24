import { Label } from "@/components/ui/label";
import { CheckboxCheck } from "@/registry/components/components/checkbox-check/checkbox-check";

export default function CheckboxCheckBasic() {
  return (
    <Label className="cursor-pointer text-sm">
      <CheckboxCheck />
      Mark as done
    </Label>
  );
}
