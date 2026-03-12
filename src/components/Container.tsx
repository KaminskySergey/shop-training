import type { ReactNode } from "react"
import { cn } from "../utils/utils"

interface IContainer {
    children: ReactNode,
    className?: string
}

export const Container = ({children, className}: IContainer) => {
    return <div className={cn("max-w-360  ml-auto mr-auto px-5 md:px-8", className)}>
        {children}
    </div>
}