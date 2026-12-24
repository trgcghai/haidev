"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { CheckboxCheck } from "@/registry/components/components/checkbox-check/checkbox-check";

export default function CheckboxCheckStates() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="grid gap-3 text-sm">
      <Label className="text-sm">
        <CheckboxCheck
          checked={checked}
          onChange={(event) => setChecked(event.currentTarget.checked)}
        />
        Email notifications
      </Label>
      <Label className="text-sm text-muted-foreground">
        <CheckboxCheck defaultChecked disabled />
        Required notifications
      </Label>
    </div>
  );
}
