import type { ReactNode } from "react";
import WorkshopShell from "./WorkshopShell";
import "./workshop.css";

export const instant = false;

interface WorkshopLayoutProps {
  children: ReactNode;
}

export default function WorkshopLayout({ children }: WorkshopLayoutProps) {
  return <WorkshopShell>{children}</WorkshopShell>;
}
