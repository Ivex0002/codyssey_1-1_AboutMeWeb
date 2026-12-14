import type { ReactNode } from "react";

export function WhiteRoundBox({children}:{children:ReactNode}) {
  return <div className="bg-white rounded-2xl p-6">
      {children}
    </div>;
}
