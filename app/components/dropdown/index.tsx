import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useDirection } from "@app/hooks/use-direction";

interface Props {
  buttonLabel: React.ReactNode;
  buttonStyle?: string;
  items: (close: () => void) => React.ReactNode;
}

export default function Dropdown(props: Props) {
  const popoverTargetId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLUListElement>(null);
  const dir = useDirection();

  const [openUpwards, setOpenUpwards] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasMeasured, setHasMeasured] = useState(false);

  // Determine dropdown direction
  const updateDirection = () => {
    if (!buttonRef.current || !dropdownRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const dropdownHeight = dropdownRef.current.offsetHeight;
    const spaceBelow = window.innerHeight - buttonRect.bottom;
    const spaceAbove = buttonRect.top;

    setOpenUpwards(spaceBelow < dropdownHeight && spaceAbove > dropdownHeight);
  };

  useLayoutEffect(() => {
    if (isOpen) {
      const id = requestAnimationFrame(() => {
        updateDirection();
        setHasMeasured(true);
      });
      return () => cancelAnimationFrame(id);
    } else {
      setHasMeasured(false);
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      window.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        ref={buttonRef}
        className={clsx("btn", props.buttonStyle)}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
      >
        {props.buttonLabel}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            ref={dropdownRef}
            id={popoverTargetId}
            initial={{ opacity: 0, scale: 0.95, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -5 }}
            transition={{ duration: 0.15 }}
            className={clsx(
              "menu w-52 rounded-box bg-base-200 shadow-sm z-50",
              hasMeasured
                ? "absolute"
                : "fixed top-[-9999px] left-[-9999px] invisible pointer-events-none",
              hasMeasured &&
                (openUpwards ? "bottom-full mb-2" : "top-full mt-2"),
              hasMeasured && (dir === "rtl" ? "left-0" : "right-0")
            )}
          >
            {props.items(() => setIsOpen(false))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
