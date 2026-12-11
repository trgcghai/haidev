import { uiCopy } from "@/lib/ui-copy";
import Typewriter from "@/components/fancy/text/typewriter";
import { CONFIG } from "@/constants/config";

const RoleTyper = () => {
  return (
    <p className="whitespace-pre-wrap text-secondary-foreground md:text-lg sm:text-base text-sm text-center md:text-left">
      <span>{uiCopy.common.roleTyper}</span>
      <Typewriter
        text={CONFIG.USER.roles}
        speed={70}
        className="text-primary text-pretty"
        waitTime={1500}
        deleteSpeed={40}
        cursorChar={"_"}
        as={"span"}
      />
    </p>
  );
};

export default RoleTyper;
