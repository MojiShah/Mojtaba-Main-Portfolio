import { cn } from "cn";
import { ComponentProps } from "react";

type ContainerProps = ComponentProps<"div">;

export function Container({children,className,...props}:ContainerProps){
    return (
        <div {...props} className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",className)}>
            {children}
        </div>
    )
}