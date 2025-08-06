"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { PanelLeftIcon } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const Sidebar = ({ isOpen, setIsOpen, children }) => {
  const isMobile = useIsMobile()

  return (
    <div className="relative h-full">
      {isMobile && (
        <div className="absolute left-0 top-0 z-30 p-1">
          <Button size="icon" variant="ghost" onClick={() => setIsOpen(!isOpen)}>
            <PanelLeftIcon className="h-4 w-4" />
          </Button>
        </div>
      )}
      <SidebarContent isOpen={isOpen}>{children}</SidebarContent>
      {isMobile && isOpen && <SidebarOverlay onClick={() => setIsOpen(false)} />}
    </div>
  )
}

const SidebarContent = ({ isOpen, className, children }) => {
  const isMobile = useIsMobile()

  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "bg-muted/40 border-r fixed left-0 top-0 z-40 flex h-full w-[260px] flex-col overflow-hidden border pt-14 transition-all duration-300 ease-in-out",
        isMobile && !isOpen && "-translate-x-full",
        className
      )}
    >
      {children}
    </div>
  )
}

const SidebarOverlay = ({ onClick }) => (
  <div
    onClick={onClick}
    className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
  />
)

const SidebarHeader = ({ className, children }) => (
  <div className={cn("flex items-center gap-2 p-4", className)}>{children}</div>
)

const SidebarBody = ({ className, children }) => (
  <div className={cn("flex-1 overflow-auto px-4", className)}>{children}</div>
)

const SidebarFooter = ({ className, children }) => (
  <div className={cn("flex items-center gap-2 p-4", className)}>{children}</div>
)

const SidebarInput = ({ className, ...props }) => (
  <Input
    className={cn("h-8 bg-background px-3 text-sm shadow-none", className)}
    {...props}
  />
)

const SidebarSeparator = ({ className }) => (
  <Separator className={cn("my-2", className)} />
)

const SidebarGroup = ({ className, children }) => (
  <div className={cn("grid gap-2 py-2", className)}>{children}</div>
)

const SidebarItem = React.forwardRef(({ className, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      ref={ref}
      className={cn(
        "text-muted-foreground hover:bg-muted hover:text-foreground group flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
        className
      )}
      {...props}
    />
  )
})
SidebarItem.displayName = "SidebarItem"

export {
  Sidebar,
  SidebarContent,
  SidebarOverlay,
  SidebarHeader,
  SidebarBody,
  SidebarFooter,
  SidebarInput,
  SidebarSeparator,
  SidebarGroup,
  SidebarItem,
}
