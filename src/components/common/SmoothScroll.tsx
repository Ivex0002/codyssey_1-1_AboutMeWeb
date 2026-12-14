import { motion, type HTMLMotionProps } from "framer-motion";

interface SmoothScrollProps extends HTMLMotionProps<"div"> {}

export function SmoothScroll({
  children,
  className = "",
  ...props
}: SmoothScrollProps) {
  return (
    <motion.div
      {...props}
      className={`overflow-y-auto overflow-x-hidden scroll-smooth ${className}`}
    >
      {children}
    </motion.div>
  );
}
