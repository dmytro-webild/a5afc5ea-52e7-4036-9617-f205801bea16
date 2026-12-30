import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, onFloor, type ModelPose } from "@/components/kit/modelPoseMedia";
import EraTitle from "@/components/kit/EraTitle";
import SectionStage from "@/components/kit/SectionStage";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FlightItem = { label?: string; title: string; description?: string; pose: ModelPose; side?: "left" | "right" };

type FeaturesModelFlightEraProps = { items: FlightItem[]; modelNode?: ReactNode; ariaLabel?: string; className?: string };

const FeaturesModelFlightEra = ({ items, modelNode, ariaLabel = "Why stay with us", className }: FeaturesModelFlightEraProps) => {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section ref={sectionRef} aria-label={ariaLabel} data-scene className={cn("relative w-full overflow-x-clip bg-background py-[var(--section-space)]", className)}>
      {modelNode && <SectionStage stage={{ model: modelNode, glide: true }} scope={sectionRef} />}
      {items.map((item) => (
        <div key={item.title} {...modelChapter(reduce ? undefined : onFloor(item.pose))} className="relative mx-auto flex w-[min(var(--container),82rem)] flex-col items-stretch justify-center gap-6 py-10 lg:h-[92svh] lg:flex-row lg:items-center lg:justify-start lg:gap-0 lg:py-0">
          <div aria-hidden="true" data-model-anchor="" className={cn("relative h-[40svh] w-full flex-none lg:absolute lg:inset-y-[14%] lg:h-auto lg:w-[50%]", item.side === "right" ? "lg:left-0 lg:right-auto" : "lg:left-auto lg:right-0")} />
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.02, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn("relative z-20 w-full text-center lg:w-[40%] lg:text-start xl:w-[36%]", item.side === "right" && "lg:ms-auto")}
          >
            <div className="flex flex-col items-center gap-6 lg:items-start">
              {item.label && <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">{item.label}</p>}
              <div className="w-max max-w-full lg:[&>div]:items-start lg:[&>div]:text-start">
                <EraTitle text={item.title} align="center" className="max-w-[9em] text-balance text-[length:min(var(--text-h2),4.4vw)] uppercase leading-[1.05] text-primary max-lg:text-[length:var(--text-h2)]" />
              </div>
              {item.description && <p className="mx-auto max-w-[26rem] text-balance text-center text-[length:var(--text-body)] leading-[1.55] lg:mx-0 lg:text-start">{item.description}</p>}
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
};

export default FeaturesModelFlightEra;
